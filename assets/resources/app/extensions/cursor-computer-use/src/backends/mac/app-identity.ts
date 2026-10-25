/**
 * An installed app's bundle id, display name, and icon, for the MCP Allowlist
 * setting. The id and name come from the bundle on disk, which needs no
 * permission; the icon comes from the macOS helper, since many apps keep theirs
 * in an asset catalog.
 */

import { execFile } from "node:child_process";
import { basename, join } from "node:path";

export interface ComputerUseAppIdentity {
	bundleId: string;
	name: string;
	/** A PNG data URI. */
	iconDataUri?: string;
}

export type RunCommand = (command: string, args: readonly string[]) => Promise<string>;

const runCommand: RunCommand = (command, args) =>
	new Promise((resolve, reject) => {
		execFile(command, [...args], { timeout: 5_000, encoding: "utf8" }, (error, stdout) =>
			error ? reject(error) : resolve(stdout)
		);
	});

export class MacAppIdentityResolver {
	/** By bundle path: an installed app's id, name, and icon do not change. */
	private readonly byBundlePath = new Map<string, Promise<ComputerUseAppIdentity | undefined>>();

	constructor(
		private readonly readIcon: (bundlePath: string) => Promise<string | undefined>,
		private readonly run: RunCommand = runCommand
	) { }

	/** The installed app with this bundle id, found through Spotlight, for the MCP Allowlist setting. */
	async describeBundleId(bundleId: string): Promise<ComputerUseAppIdentity | undefined> {
		// Interpolated into the Spotlight query, so only bundle id characters pass.
		const paths = /^[A-Za-z0-9.-]+$/.test(bundleId)
			? await this.run("/usr/bin/mdfind", [`kMDItemCFBundleIdentifier == "${bundleId}"c`]).catch(() => "")
			: "";
		const bundlePath = paths.split("\n").find(path => path.endsWith(".app"));
		const app = bundlePath === undefined ? undefined : await this.describeBundlePath(bundlePath);
		if (bundlePath === undefined || app === undefined) {
			return undefined;
		}
		// Outside the cache, so an icon the helper couldn't draw yet is tried again next time.
		const iconDataUri = await this.readIcon(bundlePath).catch(() => undefined);
		return iconDataUri === undefined ? app : { ...app, iconDataUri };
	}

	private describeBundlePath(bundlePath: string): Promise<ComputerUseAppIdentity | undefined> {
		let pending = this.byBundlePath.get(bundlePath);
		if (pending === undefined) {
			pending = this.describeBundle(bundlePath);
			this.byBundlePath.set(bundlePath, pending);
		}
		return pending;
	}

	private async describeBundle(bundlePath: string): Promise<ComputerUseAppIdentity | undefined> {
		const plistValue = async (key: string) => {
			try {
				const value = (await this.run("/usr/bin/plutil", ["-extract", key, "raw", "-o", "-", join(bundlePath, "Contents", "Info.plist")])).trim();
				return value.length > 0 ? value : undefined;
			} catch {
				return undefined;
			}
		};
		const bundleId = await plistValue("CFBundleIdentifier");
		if (bundleId === undefined) {
			return undefined;
		}
		// Prefer CFBundleDisplayName, else the bundle's file name as Finder shows it.
		return { bundleId, name: (await plistValue("CFBundleDisplayName")) ?? basename(bundlePath, ".app") };
	}
}
