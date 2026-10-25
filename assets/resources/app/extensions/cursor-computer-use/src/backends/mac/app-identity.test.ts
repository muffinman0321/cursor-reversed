import { describe, expect, it, vi } from "vitest";
import { MacAppIdentityResolver } from "./app-identity";

const plists: Record<string, Record<string, string>> = {
	"/System/Applications/Calculator.app/Contents/Info.plist": { CFBundleIdentifier: "com.apple.calculator" },
	"/Applications/Host.app/Contents/Helpers/Foo.app/Contents/Info.plist": { CFBundleIdentifier: "com.example.foo", CFBundleDisplayName: "Foo Pro" },
};
const run = vi.fn(async (_command: string, args: readonly string[]) => {
	const value = plists[args[args.length - 1]]?.[args[1]];
	if (value === undefined) {
		throw new Error("not found");
	}
	return `${value}\n`;
});
const runWithSpotlight = vi.fn(async (command: string, args: readonly string[]) =>
	command === "/usr/bin/mdfind" ? "/Users/me/Library/Foo.app/Contents/Resources\n/System/Applications/Calculator.app\n" : run(command, args)
);

describe("MacAppIdentityResolver", () => {
	it("finds an app by bundle id, and rejects an id that is not one", async () => {
		const resolver = new MacAppIdentityResolver(async () => undefined, runWithSpotlight);
		expect(await resolver.describeBundleId("com.apple.calculator")).toEqual({ bundleId: "com.apple.calculator", name: "Calculator" });
		expect(await resolver.describeBundleId('x" || kMDItemFSName == "*')).toBeUndefined();
		expect(runWithSpotlight).toHaveBeenCalledWith("/usr/bin/mdfind", ['kMDItemCFBundleIdentifier == "com.apple.calculator"c']);
	});

	it("tries an icon the helper could not draw again on the next lookup", async () => {
		const readIcon = vi.fn().mockResolvedValueOnce(undefined).mockResolvedValue("data:image/png;base64,AAAA");
		const resolver = new MacAppIdentityResolver(readIcon, runWithSpotlight);
		expect(await resolver.describeBundleId("com.apple.calculator")).toEqual({ bundleId: "com.apple.calculator", name: "Calculator" });
		expect(await resolver.describeBundleId("com.apple.calculator")).toEqual({ bundleId: "com.apple.calculator", name: "Calculator", iconDataUri: "data:image/png;base64,AAAA" });
	});
});
