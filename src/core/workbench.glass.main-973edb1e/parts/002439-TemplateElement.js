;

function formatSourceItemLabel(item: ContextUsageCanvasItem): string {
	return item.source?.kind === 'file' ? item.source.label : item.label;
}

function partitionCategoryItems(
	items: readonly ContextUsageCanvasItem[],
): {
	readonly roots: readonly ContextUsageCanvasItem[];
	readonly groups: readonly CategoryItemGroup[];
} {
	const groupsByParentId = new Map<string, ContextUsageCanvasItem[]>();
	const roots: ContextUsageCanvasItem[] = [];

	for (const item of items) {
		const parentId = item.parentId;
		if (parentId !== undefined && !parentId.startsWith('category:')) {
			const existing = groupsByParentId.get(parentId);
			if (existing !== undefined) {
				existing.push(item);
				continue;
			}
			groupsByParentId.set(parentId, [item]);
			continue;
		}
		roots.push(item);
	}

	const groups: CategoryItemGroup[] = [];
	for (const [groupId, children] of groupsByParentId) {
		groups.push({
			groupId,
			title: GROUP_TITLES[groupId] ?? groupId,
			children: [...children].sort(
				(a, b) => getItemEstimatedTokens(b) - getItemEstimatedTokens(a),
			),
		});
	}

	groups.sort(
		(a, b) =>
			Math.max(...b.children.map((child) => getItemEstimatedTokens(child))) -
			Math.max(...a.children.map((child) => getItemEstimatedTokens(child))),
	);

	roots.sort((a, b) => getItemEstimatedTokens(b) - getItemEstimatedTokens(a));

	return { roots, groups };
}

type CategoryDisplayEntry =
	| { kind: 'item'; item: ContextUsageCanvasItem; weight: number }
	| { kind: 'group'; group: CategoryItemGroup; weight: number };

type ConversationTurnDisplayEntry = {
	readonly turnId: string;
	readonly title: string;
	readonly entries: readonly CategoryDisplayEntry[];
	readonly tokens: number;
};

/** The turns the report grouped the conversation rows into, with their rows. */
function buildConversationTurnDisplayEntries(
	items: readonly ContextUsageCanvasItem[],
	turns: readonly ContextUsageCanvasConversationTurn[],
): readonly ConversationTurnDisplayEntry[] {
	const itemsById = new Map(items.map((item) => [item.id, item]));
	return turns.map((turn) => {
		const entries: CategoryDisplayEntry[] = [];
		for (const itemId of turn.itemIds) {
			const item = itemsById.get(itemId);
			if (item !== undefined) {
				entries.push({ kind: 'item', item, weight: getItemEstimatedTokens(item) });
			}
		}
		return {
			turnId: turn.id,
			title: turn.title,
			entries,
			tokens: entries.reduce((sum, entry) => sum + entry.weight, 0),
		};
	});
}

function buildCategoryDisplayEntries(
	roots: readonly ContextUsageCanvasItem[],
	groups: readonly CategoryItemGroup[],
): readonly CategoryDisplayEntry[] {
	const entries: CategoryDisplayEntry[] = [
		...roots.map((item) => ({
			kind: 'item' as const,
			item,
			weight: getItemEstimatedTokens(item),
		})),
		...groups.map((group) => ({
			kind: 'group' as const,
			group,
			weight: group.children.reduce(
				(sum, child) => sum + getItemEstimatedTokens(child),
				0,
			),
		})),
	];
	return entries.sort((a, b) => b.weight - a.weight);
}

// Inline anchor styled like the rest: normal (inherited) color, underline only
// while the link itself is hovered. Never the default blue link color.
// ============================================================================
// Category & breakdown UI
// ============================================================================
function InlineLink({
	href,
	children,
}: {
	href: string;
	children: ReactNode;
}) {
	const [hovered, setHovered] = useState(false);
	return (
		<a
			href={href}
			target="_blank"
			rel="noreferrer"
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			style={{
				color: 'inherit',
				textDecoration: hovered ? 'underline' : 'none',
				textUnderlineOffset: 2,
			}}
		>
			{children}
		</a>
	);
}

function CategorySectionIntro({ categoryId }: { categoryId: string }) {
	if (categoryId === 'skills') {
		return (
			<Text tone="secondary">
				{getCategoryHelpText('skills')} You can turn this off per skill with{' '}
				<InlineLink href="https://cursor.com/docs/skills#frontmatter-fields">
					disable-model-invocation
				</InlineLink>
				.
			</Text>
		);
	}
	return <Text tone="secondary">{getCategoryHelpText(categoryId)}</Text>;
}

function CategoryIcon({
	categoryId,
	color,
}: {
	categoryId: string;
	color: string;
}) {
	return (
		<Icon
			name={CATEGORY_ICON_NAMES[categoryId] ?? 'square'}
			size={ROW_ICON_PX}
			color={color}
		/>
	);
}

function CategoryDescriptionRow({ categoryId }: { categoryId: string }) {
	return (
		<div
			style={{
				width: '100%',
				minWidth: 0,
				boxSizing: 'border-box',
				paddingLeft: ROW_PAD_X_PX + 6,
				paddingRight: ROW_PAD_X_PX,
				paddingTop: 12,
				paddingBottom: 4,
				marginBottom: 8,
			}}
		>
			<CategorySectionIntro categoryId={categoryId} />
		</div>
	);
}

function CategoryCollapsibleSection({
	category,
	sectionCount,
	open,
	onOpenChange,
	children,
	showTokensUnit = false,
}: {
	category: ContextUsageCanvasCategory;
	sectionCount: number;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	children: ReactNode;
	showTokensUnit?: boolean;
}) {
	const theme = useHostTheme();
	const accent = theme.category[toSwatchColor(category.color)];
	const background = \`color-mix(in srgb, \${theme.fill.quaternary} 95%, \${accent} 5%)\`;

	return (
		<div style={{ minWidth: 0 }}>
			<div
				style={{
					background,
					borderRadius: ROW_BORDER_RADIUS_PX,
					minWidth: 0,
				}}
			>
				<button
					type="button"
					aria-expanded={open}
					onClick={() => onOpenChange(!open)}
					style={{
						display: 'flex',
						alignItems: 'center',
						columnGap: ROW_GAP_PX,
						width: '100%',
						minWidth: 0,
						minHeight: ROW_MIN_HEIGHT_PX,
						paddingLeft: ROW_PAD_X_PX,
						paddingRight: ROW_PAD_X_PX,
						boxSizing: 'border-box',
						color: theme.text.primary,
						background: 'transparent',
						border: 'none',
						appearance: 'none',
						cursor: 'pointer',
						font: 'inherit',
						textAlign: 'left',
					}}
				>
					<LeadingBox>
						<RowChevron open={open} color={theme.text.secondary} />
					</LeadingBox>
					<LeadingBox>
						<CategoryIcon categoryId={category.id} color={accent} />
					</LeadingBox>
					<RowLabel
						label={category.label}
						count={sectionCount > 0 ? sectionCount : undefined}
					/>
					<RowTrailing>
						{showTokensUnit
							? \`\${formatTokenLabel(category.tokens)} tokens\`
							: formatTokenLabel(category.tokens)}
					</RowTrailing>
				</button>
			</div>
			{open ? (
				<div style={{ paddingTop: 4, minWidth: 0 }}>
					<CategoryDescriptionRow categoryId={category.id} />
					{children}
				</div>
			) : null}
		</div>
	);
}

// Subagent descriptions arrive as "name: description", sometimes with a leading
// markdown bullet ("- name: description"). Drop the bullet and the leading name
// (and its colon) since the row already shows the name as its label.
function stripLeadingLabel(label: string, text: string): string {
	let trimmed = text.trimStart();
	if (trimmed.startsWith('- ')) {
		trimmed = trimmed.slice(2).trimStart();
	}
	if (
		label.length > 0 &&
		trimmed.toLowerCase().startsWith(label.toLowerCase())
	) {
		const rest = trimmed.slice(label.length).trimStart();
		return rest.startsWith(':') ? rest.slice(1).trimStart() : rest;
	}
	return trimmed;
}

function getDisplayText(text: string): string {
	// Many entries arrive as markdown list items; drop a single leading "- "
	// bullet so the body reads cleanly. Counts use the original text upstream.
	const trimmedStart = text.trimStart();
	const value = trimmedStart.startsWith('- ')
		? trimmedStart.slice(2)
		: text;
	if (value.length <= ${WFl}) {
		return value;
	}
	return \`\${value.slice(0, ${WFl})}\\n\\n\u2026 truncated for display\`;
}

function toSwatchColor(color: string | undefined): Color {
	if (
		color === 'gray' ||
		color === 'purple' ||
		color === 'green' ||
		color === 'yellow' ||
		color === 'cyan' ||
		color === 'pink' ||
		color === 'blue' ||
		color === 'orange' ||
		color === 'red'
	) {
		return color;
	}
	return 'gray';
}

function ContextUsageItemBody({ item }: { item: ContextUsageCanvasItem }) {
	const { tokens: themeTokens } = useHostTheme();
	const boxStyle: CSSProperties = {
		boxSizing: 'border-box',
		marginTop: 4,
		marginBottom: 4,
		// Pull left by the box padding so the text inside lines up with the row
		// label above; the right edge stays flush with the end of the table.
		marginLeft: -ROW_PAD_X_PX,
		background: themeTokens.bg.editor,
		border: \`1px solid \${themeTokens.stroke.tertiary}\`,
		borderRadius: ROW_BORDER_RADIUS_PX,
		padding: \`10px \${ROW_PAD_X_PX}px\`,
	};
	return (
		<div style={boxStyle}>
			<Text
				size="small"
				tone="secondary"
				style={{
					whiteSpace: 'pre-wrap',
					wordBreak: 'break-word',
					lineHeight: '1.6',
				}}
			>
				{getDisplayText(item.text)}
			</Text>
		</div>
	);
}

function ToolDefinitionRow({
	item,
	depth,
}: {
	item: ContextUsageCanvasItem;
	depth: number;
}) {
	const { tokens: themeTokens } = useHostTheme();
	const description = TOOL_DEFINITION_DESCRIPTIONS[item.label];
	return (
		<ContextUsageTreeRow
			label={item.label}
			depth={depth}
			leading={
				<CategoryIcon categoryId="tools" color={themeTokens.text.tertiary} />
			}
			trailing={formatItemTrailing(item)}
		>
			{description !== undefined ? (
				<div
					style={{
						paddingLeft: rowLabelIndent(depth),
						paddingRight: ROW_PAD_X_PX,
						paddingTop: 4,
						paddingBottom: 10,
						minWidth: 0,
					}}
				>
					<Text tone="secondary">{description}</Text>
				</div>
			) : undefined}
		</ContextUsageTreeRow>
	);
}

function FolderIcon({ open }: { open: boolean }) {
	const { tokens: themeTokens } = useHostTheme();
	return (
		<Icon
			name={open ? 'folderOpen' : 'folder'}
			size={ROW_ICON_PX}
			color={themeTokens.text.tertiary}
		/>
	);
}

function CategoryEntriesList({
	entries,
	categoryId,
	depth,
}: {
	entries: readonly CategoryDisplayEntry[];
	categoryId: string;
	depth: number;
}) {
	const dispatch = useCanvasAction();
	const { tokens: themeTokens } = useHostTheme();
	const fileLabelAction = (item: ContextUsageCanvasItem) => {
		if (item.source?.kind !== 'file') {
			return undefined;
		}
		const { path, label } = item.source;
		return {
			title: path,
			ariaLabel: \`Open \${label}\`,
			onAction: () =>
				dispatch({
					type: 'openFile',
					path,
				}),
		};
	};

	const isItemExpandable = (item: ContextUsageCanvasItem) =>
		item.source?.kind !== 'file' && item.text.length > 0;

	// Inside a conversation turn, a few rows get a more specific glyph than the
	// generic chat bubble: tool calls use the wrench, and the user's own turn
	// uses a horizontally-flipped bubble so it points the other way.
	const renderItemLeading = (label: string) => {
		const iconColor = themeTokens.text.tertiary;
		if (categoryId === 'conversation') {
			if (label.toLowerCase().startsWith('tool')) {
				return <Icon name="wrench" size={ROW_ICON_PX} color={iconColor} />;
			}
			if (label === 'User Message') {
				return (
					<Icon
						name="chatBubble"
						size={ROW_ICON_PX}
						color={iconColor}
						style={{ transform: 'scaleX(-1)' }}
					/>
				);
			}
		}
		return <CategoryIcon categoryId={categoryId} color={iconColor} />;
	};

	const renderItemRow = (
		item: ContextUsageCanvasItem,
		options: { defaultOpen?: boolean; depth: number },
	) => (
		<ContextUsageTreeRow
			label={formatSourceItemLabel(item)}
			labelAction={fileLabelAction(item)}
			defaultOpen={options.defaultOpen}
			depth={options.depth}
			leading={renderItemLeading(formatSourceItemLabel(item))}
			trailing={formatItemTrailing(item)}
		>
			{item.source?.kind !== 'file' && item.text.length > 0 ? (
				categoryId === 'subagents' && !item.text.includes('\\n') ? (
					<div
						style={{
							paddingLeft: rowLabelIndent(options.depth),
							paddingRight: ROW_PAD_X_PX,
							paddingTop: 4,
							paddingBottom: 10,
							minWidth: 0,
						}}
					>
						<Text tone="secondary">
							{stripLeadingLabel(formatSourceItemLabel(item), item.text)}
						</Text>
					</div>
				) : (
					<div
						style={{
							paddingLeft: rowLabelIndent(options.depth),
							paddingRight: 0,
							minWidth: 0,
						}}
					>
						<ContextUsageItemBody item={item} />
					</div>
				)
			) : null}
		</ContextUsageTreeRow>
	);

	const renderEntry = (entry: CategoryDisplayEntry) => {
		if (entry.kind === 'item') {
			return categoryId === 'tools' ? (
				<div key={entry.item.id}>
					<ToolDefinitionRow item={entry.item} depth={depth} />
				</div>
			) : (
				<div key={entry.item.id}>{renderItemRow(entry.item, { depth })}</div>
			);
		}
		// Folders sit flush with the category header (no left padding) so their
		// chevron/icon line up with it. Leaf children share the group's icon
		// column (reserved gutter keeps icons aligned). But if children can
		// themselves expand, their chevrons would land in the same column as the
		// folder's guide line and overlap it, so those get indented one level.
		const childDepth = entry.group.children.some(isItemExpandable) ? 1 : 0;
		return (
			<div key={entry.group.groupId}>
				<ContextUsageTreeRow
					depth={0}
					label={entry.group.title}
					count={entry.group.children.length}
					leading={(groupOpen) => <FolderIcon open={groupOpen} />}
					guide
					defaultOpen={false}
					trailing={formatGroupTrailing(entry.group.children)}
				>
					<Stack gap={4}>
						{entry.group.children.map((child) => (
							<div key={child.id}>
								{renderItemRow(child, {
									defaultOpen: false,
									depth: childDepth,
								})}
							</div>
						))}
					</Stack>
				</ContextUsageTreeRow>
			</div>
		);
	};

	return (
		<Stack gap={4}>
			{entries.map(renderEntry)}
		</Stack>
	);
}

function ConversationTurnEntriesList({
	turns,
	categoryId,
}: {
	turns: readonly ConversationTurnDisplayEntry[];
	categoryId: string;
}) {
	return (
		<Stack gap={4}>
			{turns.map((turn) => (
				<ConversationTurnRow
					key={turn.turnId}
					turn={turn}
					categoryId={categoryId}
				/>
			))}
		</Stack>
	);
}

function ConversationTurnRow({
	turn,
	categoryId,
}: {
	turn: ConversationTurnDisplayEntry;
	categoryId: string;
}) {
	const { tokens: themeTokens } = useHostTheme();
	const [open, setOpen] = useState(false);
	// Render each turn as a flush folder (chat-bubbles icon + chevron, no left
	// padding), exactly like the folders inside Rules / Skills / MCP.
	return (
		<ContextUsageTreeRow
			label={turn.title}
			count={turn.entries.length}
			trailing={formatTokenLabel(turn.tokens)}
			open={open}
			onOpenChange={setOpen}
			depth={0}
			leading={
				<Icon
					name="chatBubbles"
					size={ROW_ICON_PX}
					color={themeTokens.text.tertiary}
				/>
			}
			guide
		>
			<CategoryEntriesList
				entries={turn.entries}
				categoryId={categoryId}
				depth={1}
			/>
		</ContextUsageTreeRow>
	);
}

function CategoryItems({
	items,
	categoryId,
	depth,
	conversationTurns,
}: {
	items: readonly ContextUsageCanvasItem[];
	categoryId: string;
	depth: number;
	conversationTurns?: readonly ContextUsageCanvasConversationTurn[];
}) {
	if (categoryId === 'conversation' && conversationTurns !== undefined) {
		return (
			<ConversationTurnEntriesList
				turns={buildConversationTurnDisplayEntries(items, conversationTurns)}
				categoryId={categoryId}
			/>
		);
	}

	const { roots, groups } = partitionCategoryItems(items);
	return (
		<CategoryEntriesList
			entries={buildCategoryDisplayEntries(roots, groups)}
			categoryId={categoryId}
			depth={depth}
		/>
	);
}

const CONTEXT_REDUCTION_PROMPT =
	'Read this context usage canvas and its corresponding data. Are there any opportunities to reduce context usage? Feel free to update the canvas to call out specific items or opportunities if helpful.';
function AskAboutContextUsage() {
	const dispatch = useCanvasAction();
	return (
		<Button
			onClick={() =>
				dispatch({
					type: 'newComposerChat',
					userPrompt: CONTEXT_REDUCTION_PROMPT,
				})
			}
		>
			{COPY.debugButton}
		</Button>
	);
}

// ============================================================================
// Header
// ============================================================================
function ContextUsageHeader({
	chatName,
	composerId,
}: {
	chatName: string;
	composerId?: string;
}) {
	const dispatch = useCanvasAction();
	const { tokens: themeTokens } = useHostTheme();
	const trimmedComposerId = composerId?.trim();
	const canOpenChat =
		trimmedComposerId !== undefined && trimmedComposerId.length > 0;

	return (
		<div
			style={{
				display: 'flex',
				alignItems: 'flex-start',
				gap: 12,
				width: '100%',
				minWidth: 0,
				boxSizing: 'border-box',
			}}
		>
			<div
				style={{
					flex: 1,
					minWidth: 0,
					display: 'flex',
					flexDirection: 'column',
					gap: 6,
				}}
			>
				<span
					style={{
						...META_LABEL_TEXT,
						color: themeTokens.text.tertiary,
					}}
				>
					{COPY.eyebrow}
				</span>
				{canOpenChat ? (
					<span
						role="link"
						tabIndex={0}
						title={COPY.openChat}
						aria-label={COPY.openChat}
						onClick={() =>
							dispatch({
								type: 'openAgent',
								agentId: trimmedComposerId,
							})
						}
						onKeyDown={(event) => {
							if (event.key !== 'Enter' && event.key !== ' ') {
								return;
							}
							event.preventDefault();
							dispatch({
								type: 'openAgent',
								agentId: trimmedComposerId,
							});
						}}
						style={{
							display: 'inline-flex',
							alignItems: 'center',
							gap: 6,
							minWidth: 0,
							maxWidth: '100%',
							alignSelf: 'flex-start',
							cursor: 'pointer',
						}}
					>
						<span
							style={{
								...TITLE_TEXT,
								minWidth: 0,
								overflow: 'hidden',
								textOverflow: 'ellipsis',
								whiteSpace: 'nowrap',
								color: themeTokens.text.primary,
							}}
						>
							{chatName}
						</span>
						<Icon
							name="arrowRightUp"
							size={18}
							color={themeTokens.text.quaternary}
							style={{ flexShrink: 0 }}
						/>
					</span>
				) : (
				<span
					style={{
						...TITLE_TEXT,
						minWidth: 0,
						overflow: 'hidden',
						textOverflow: 'ellipsis',
						whiteSpace: 'nowrap',
						color: themeTokens.text.primary,
					}}
				>
					{chatName}
				</span>
				)}
			</div>
		</div>
	);
}

function HeaderMetaChunk({
	label,
	value,
}: {
	label: string;
	value: ReactNode;
}) {
	const { tokens: themeTokens } = useHostTheme();
	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 4,
				flex: 1,
				minWidth: 0,
			}}
		>
			<span
				style={{
					...META_LABEL_TEXT,
					color: themeTokens.text.tertiary,
				}}
			>
				{label}
			</span>
			<span
				style={{
					fontSize: 15,
					lineHeight: '20px',
					color: themeTokens.text.primary,
					fontVariantNumeric: 'tabular-nums',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					whiteSpace: 'nowrap',
				}}
			>
				{value}
			</span>
		</div>
	);
}

// ============================================================================
// Donut chart
// ============================================================================
const CONTEXT_PIE_SIZE_PX = 240;
const CONTEXT_PIE_STROKE_WIDTH_PX = 32;
const CONTEXT_PIE_SLICE_GAP_PX = 2;
const CONTEXT_PIE_REMAINDER_ID = '__remainder';

function ContextUsagePie({
	segments,
	total,
	percentLabel,
}: {
	segments: readonly { id: string; label: string; value: number; color?: Color }[];
	total: number;
	percentLabel: string;
}) {
	const theme = useHostTheme();
	const [hoveredId, setHoveredId] = useState<string | null>(null);
	const size = CONTEXT_PIE_SIZE_PX;
	const strokeWidth = CONTEXT_PIE_STROKE_WIDTH_PX;
	const radius = (size - strokeWidth) / 2;
	const circumference = 2 * Math.PI * radius;
	const center = size / 2;

	const safeTotal = total > 0 ? total : 0;
	const used = segments.reduce(
		(sum, segment) => sum + (segment.value > 0 ? segment.value : 0),
		0,
	);
	const remainder = Math.max(0, safeTotal - used);
	const denom = safeTotal > 0 ? safeTotal : used > 0 ? used : 1;

	// Colored category arcs fill up to the used portion; a muted remainder arc
	// completes the ring so the donut reads as "share of the whole window".
	const ringSlices = [
		...segments
			.filter((segment) => segment.value > 0)
			.map((segment) => ({
				id: segment.id,
				label: segment.label,
				value: segment.value,
				color: theme.category[segment.color ?? 'gray'],
				interactive: true,
			})),
		...(remainder > 0
			? [
				{
					id: CONTEXT_PIE_REMAINDER_ID,
					label: '',
					value: remainder,
					color: theme.fill.tertiary,
					interactive: false,
				},
			]
			: []),
	];
	const gap = ringSlices.length > 1 ? CONTEXT_PIE_SLICE_GAP_PX : 0;

	let startLength = 0;
	const arcs = ringSlices.map((slice) => {
		const fraction = slice.value / denom;
		const fullLength = fraction * circumference;
		const dash = Math.max(0, fullLength - gap);
		const dashOffset = -startLength;
		startLength += fullLength;
		return { ...slice, dash, dashOffset };
	});

	// On hover, the center shows the hovered category and its share of the
	// window; otherwise it shows the overall fill.
	const hoveredSegment = segments.find((segment) => segment.id === hoveredId);
	const centerValue =
		hoveredSegment !== undefined
			? \`\${Math.round((hoveredSegment.value / denom) * 100)}%\`
			: percentLabel;
	const centerCaption =
		hoveredSegment !== undefined ? hoveredSegment.label : COPY.donutCaption;

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
			<div style={{ position: 'relative', width: size, height: size }}>
				<svg
					width={size}
					height={size}
					viewBox={\`0 0 \${size} \${size}\`}
					role="img"
					aria-label={\`Context usage: \${percentLabel} of the window used\`}
					style={{ display: 'block', transform: 'rotate(-90deg)' }}
				>
					{arcs.map((arc) => (
						<circle
							key={arc.id}
							cx={center}
							cy={center}
							r={radius}
							fill="none"
							stroke={arc.color}
							strokeWidth={strokeWidth}
							strokeLinecap="butt"
							strokeDasharray={\`\${arc.dash} \${circumference}\`}
							strokeDashoffset={arc.dashOffset}
							onMouseEnter={
								arc.interactive ? () => setHoveredId(arc.id) : undefined
							}
							onMouseLeave={
								arc.interactive ? () => setHoveredId(null) : undefined
							}
							style={{
								cursor: arc.interactive ? 'pointer' : 'default',
								opacity:
									hoveredId === null || hoveredId === arc.id ? 1 : 0.4,
							}}
						/>
					))}
				</svg>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
						gap: 2,
						pointerEvents: 'none',
					}}
				>
					<span
						style={{
							...TITLE_TEXT,
							color: theme.text.primary,
							fontVariantNumeric: 'tabular-nums',
						}}
					>
						{centerValue}
					</span>
					<span
						style={{
							...META_LABEL_TEXT,
							color: theme.text.tertiary,
							maxWidth: size - strokeWidth * 2 - 8,
							textAlign: 'center',
						}}
					>
						{centerCaption}
					</span>
				</div>
			</div>
		</div>
	);
}

// ============================================================================
// Root component
// ============================================================================
export default function ContextUsageDetail() {
	const [data] = useCanvasState<ContextUsageCanvasData | null>('${HFl}', null);

	const chatName =
		data?.composerChatName?.trim() || 'Untitled Chat';
	const composerId = data?.composerId?.trim();
	const { tokens: themeTokens } = useHostTheme();

	const focusCategoryId = data?.focus?.categoryId;
	const focusNonce = data?.focus?.nonce;
	const isFocusTop =
		focusCategoryId === CONTEXT_USAGE_CANVAS_TOP_FOCUS_CATEGORY_ID;
	const [openCategoryIds, setOpenCategoryIds] = useState<Record<string, boolean>>({});
	const categoryRowRefs = useRef<Record<string, HTMLDivElement | null>>({});
	// Expand every top-level category once on first load. Guarded by a ref so
	// live data refreshes don't re-open sections the user has since collapsed.
	const didInitOpenRef = useRef(false);
	useEffect(() => {
		if (didInitOpenRef.current) {
			return;
		}
		const initialCategories = data?.categories;
		if (initialCategories === undefined || initialCategories.length === 0) {
			return;
		}
		didInitOpenRef.current = true;
		setOpenCategoryIds(() => {
			const next: Record<string, boolean> = {};
			for (const category of initialCategories) {
				next[category.id] = true;
			}
			return next;
		});
	}, [data]);
	const focusScrolledNonceRef = useRef<number | undefined>(undefined);
	useEffect(() => {
		if (focusCategoryId === undefined || isFocusTop) {
			return;
		}
		setOpenCategoryIds((prev) => ({ ...prev, [focusCategoryId]: true }));
	}, [focusCategoryId, focusNonce, isFocusTop]);
	// Scroll only after the focused category has actually expanded. Running it in
	// the same effect that requests the open would scroll a still-collapsed
	// section, and its later growth could push the target back off-screen. The
	// nonce ref ensures we scroll once per focus request, not on every toggle.
	useEffect(() => {
		if (focusCategoryId === undefined || focusNonce === undefined) {
			return;
		}
		if (focusScrolledNonceRef.current === focusNonce) {
			return;
		}
		if (isFocusTop) {
			const scroller = (document.scrollingElement ??
				document.documentElement) as HTMLElement | null;
			scroller?.scrollTo({ top: 0, behavior: 'smooth' });
			focusScrolledNonceRef.current = focusNonce;
			return;
		}
		if (openCategoryIds[focusCategoryId] !== true) {
			return;
		}
		const node = categoryRowRefs.current[focusCategoryId];
		if (node !== null && node !== undefined) {
			node.scrollIntoView({ behavior: 'smooth', block: 'start' });
			focusScrolledNonceRef.current = focusNonce;
		}
	}, [focusCategoryId, focusNonce, isFocusTop, openCategoryIds]);

	// Reserve scrollbar space on the canvas document so the layout does not
	// shift sideways when content grows tall enough to overflow. Scoped to this
	// template's document rather than the shared canvas service.
	useEffect(() => {
		const scroller = (document.scrollingElement ??
			document.documentElement) as HTMLElement | null;
		if (scroller === null) {
			return;
		}
		const previous = scroller.style.scrollbarGutter;
		scroller.style.scrollbarGutter = 'stable';
		return () => {
			scroller.style.scrollbarGutter = previous;
		};
	}, []);

	if (!data || data.categories.length === 0) {
		return (
			<Stack gap={16}>
				<ContextUsageHeader chatName={chatName} composerId={composerId} />
				<Text tone="secondary">{COPY.emptyState}</Text>
			</Stack>
		);
	}

	const categories = data.categories;
	const itemsByCategory = groupItemsByCategory(data.items);
	const largestCategory = getLargestCategory(categories);

	// Expand all / Collapse all drives every top-level category section. Each
	// section is collapsible (it always reveals at least its description), so we
	// target all of them \u2014 including categories with no discrete items.
	const expandableCategoryIds = categories.map((category) => category.id);
	const allCategoriesExpanded =
		expandableCategoryIds.length > 0 &&
		expandableCategoryIds.every((id) => openCategoryIds[id]);
	const toggleAllCategories = () => {
		const next = !allCategoriesExpanded;
		setOpenCategoryIds(() => {
			const nextState: Record<string, boolean> = {};
			for (const id of expandableCategoryIds) {
				nextState[id] = next;
			}
			return nextState;
		});
	};
	const percentFull =
		data.contextWindowSize > 0
			? (data.totalTokensUsed / data.contextWindowSize) * 100
			: 0;

	const segments = categories.map((category) => ({
		id: category.id,
		label: category.label,
		value: category.tokens,
		...(category.color ? { color: toSwatchColor(category.color) } : {}),
	}));

	const percentLabel = \`\${Math.round(percentFull)}%\`;

	return (
		<div style={{ maxWidth: 748, marginInline: 'auto', width: '100%' }}>
		<Stack gap={20}>
			<Stack gap={24}>
				<ContextUsageHeader chatName={chatName} composerId={composerId} />
				<div
					style={{
						display: 'flex',
						width: '100%',
						gap: 24,
						minWidth: 0,
					}}
				>
					{data.repository ? (
						<HeaderMetaChunk
							label={COPY.metaRepository}
							value={data.repository}
						/>
					) : null}
					<HeaderMetaChunk
						label={COPY.metaContextSize}
						value={data.contextWindowLabel}
					/>
					<HeaderMetaChunk
						label={COPY.metaTokensUsed}
						value={data.totalTokensLabel}
					/>
				</div>
				<Text tone="secondary">{COPY.intro}</Text>
			</Stack>
			<div style={{ paddingTop: 16, paddingBottom: 16 }}>
				<ContextUsagePie
					total={data.contextWindowSize}
					segments={segments}
					percentLabel={percentLabel}
				/>
			</div>
			{data.incompleteReport ? (
				<Callout tone="warning" title={COPY.incompleteReportTitle}>
					{COPY.incompleteReportBody}
				</Callout>
			) : null}
			{percentFull >= 80 && largestCategory !== undefined ? (
				<Callout tone="warning" title={COPY.contextFullTitle}>
					{largestCategory.label} is your largest bucket at{' '}
					{formatTokenCount(largestCategory.tokens)} tokens. Summarizing the conversation or
					starting a new chat usually frees the most room. Expand categories
					below to find the biggest individual items.
				</Callout>
			) : null}
			<div
				aria-hidden
				style={{
					height: 1,
					width: '100%',
					background: themeTokens.stroke.secondary,
				}}
			/>
			<Stack gap={10}>
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
						gap: 12,
						marginBottom: 8,
					}}
				>
					<span
						style={{
							...TITLE_TEXT,
							color: themeTokens.text.primary,
						}}
					>
						{COPY.explorerTitle}
					</span>
					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: 8,
							flexShrink: 0,
						}}
					>
						{expandableCategoryIds.length > 0 ? (
							<Button variant="ghost" onClick={toggleAllCategories}>
								{allCategoriesExpanded ? COPY.collapseAll : COPY.expandAll}
							</Button>
						) : null}
						<AskAboutContextUsage />
					</div>
				</div>
				<Text tone="secondary" style={{ marginBottom: 8 }}>
					{COPY.explorerIntro}
				</Text>
				<Stack gap={6}>
					{categories.map((category, index) => {
						const categoryItems = itemsByCategory.get(category.id) ?? [];
						// Header count is the total number of leaf items in the
						// category (folders are synthetic groupings, so every item is
						// a leaf), e.g. the number of skills rather than skill folders.
						const leafCount = categoryItems.length;
						return (
							<div
								key={category.id}
								ref={(node) => {
									categoryRowRefs.current[category.id] = node;
								}}
							>
								<CategoryCollapsibleSection
									category={category}
									sectionCount={leafCount}
									showTokensUnit={index === 0}
									open={openCategoryIds[category.id] ?? false}
									onOpenChange={(next) =>
										setOpenCategoryIds((prev) => ({
											...prev,
											[category.id]: next,
										}))
									}
								>
									{leafCount > 0 ? (
									<CategoryItems
										items={categoryItems}
										categoryId={category.id}
										depth={0}
										conversationTurns={data.conversationTurns}
									/>
									) : null}
								</CategoryCollapsibleSection>
							</div>
						);
					})}
				</Stack>
			</Stack>
		</Stack>
		</div>
	);
}
