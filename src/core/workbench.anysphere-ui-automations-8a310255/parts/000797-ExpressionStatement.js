O(689, 1, cb, gye), w.tf = i(function (n) {
                  rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), PRn), ""), "Layout Algorithm"), "Select a specific layout algorithm."), (d_(), oT)), Wt), cn((rb(), Fn))))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), jRn), ""), "Resolved Layout Algorithm"), "Meta data associated with the selected algorithm."), hb), bpi), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), fvt), ""), "Alignment"), "Alignment of the selected node relative to other nodes; the exact meaning depends on the used algorithm."), p9t), Da), a9t), cn(go)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), RR), ""), "Aspect Ratio"), "The desired aspect ratio of the drawing, that is the quotient of width by height."), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), Tkt), ""), "Bend Points"), "A fixed list of bend points for the edge. This is used by the 'Fixed Layout' algorithm to specify a pre-defined routing for an edge. The vector chain must include the source point, any bend points, and the target point, so it must have at least two points."), hb), i9t), cn(Ag)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), ble), ""), "Content Alignment"), "Specifies how the content of a node are aligned. Each node can individually control the alignment of its contents. I.e. if a node should be aligned top left in its parent node, the parent node should specify that option."), f9t), aT), TAe), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), eK), ""), "Debug Mode"), "Whether additional debug information shall be generated."), (Zn(), !1)), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), t9e), ""), "Direction"), "Overall direction of edges: horizontal (right / left) or vertical (down / up)."), h9t), Da), YO), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), QZ), ""), "Edge Routing"), "What kind of edge routing style should be applied for the content of a parent node. Algorithms may also set this option to single edges in order to mark them as splines. The bend point list of edges with this option set to SPLINES must be interpreted as control points for a piecewise cubic spline."), y9t), Da), qAe), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Ekt), ""), "Expand Nodes"), "If active, nodes are expanded to fill the area of their parent."), !1), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), gle), ""), "Hierarchy Handling"), "Determines whether separate layout runs are triggered for different compound nodes in a hierarchical graph. Setting a node's hierarchy handling to `INCLUDE_CHILDREN` will lay out that node and all of its descendants in a single layout run, until a descendant is encountered which has its hierarchy handling set to `SEPARATE_CHILDREN`. In general, `SEPARATE_CHILDREN` will ensure that a new layout run is triggered for a node with that setting. Including multiple levels of hierarchy in a single layout run may allow cross-hierarchical edges to be laid out properly. If the root node is set to `INHERIT` (or not set at all), the default behavior is `SEPARATE_CHILDREN`."), _9t), Da), lSt), da(Fn, xe(ke(fb, 1), Ct, 160, 0, [go]))))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), f5), ""), "Padding"), "The padding to be left to a parent element's border when placing child elements. This can also serve as an output option of a layout algorithm if node size calculation is setup appropriately."), N9t), hb), wxt), da(Fn, xe(ke(fb, 1), Ct, 160, 0, [go]))))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), CF), ""), "Interactive"), "Whether the algorithm should be run in interactive mode for the content of a parent node. What this means exactly depends on how the specific algorithm interprets this option. Usually in the interactive mode algorithms try to modify the current layout as little as possible."), !1), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), wle), ""), "interactive Layout"), "Whether the graph should be changeable interactively and by setting constraints"), !1), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), SF), ""), "Omit Node Micro Layout"), "Node micro layout comprises the computation of node dimensions (if requested), the placement of ports and their labels, and the placement of node labels. The functionality is implemented independent of any specific layout algorithm and shouldn't have any negative impact on the layout algorithm's performance itself. Yet, if any unforeseen behavior occurs, this option allows to deactivate the micro layout."), !1), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), p7e), ""), "Port Constraints"), "Defines constraints of the position of the ports of a node."), L9t), Da), pSt), cn(go)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), yle), ""), "Position"), "The position of a node, port, or label. This is used by the 'Fixed Layout' algorithm to specify a pre-defined position."), hb), us), da(go, xe(ke(fb, 1), Ct, 160, 0, [Y2, wy]))))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), UZ), ""), "Priority"), "Defines the priority of an object; its meaning depends on the specific layout algorithm and the context where it is used."), Qs), Po), da(go, xe(ke(fb, 1), Ct, 160, 0, [Ag]))))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), Yce), ""), "Randomization Seed"), "Seed used for pseudo-random number generators to control the layout algorithm. If the value is 0, the seed shall be determined pseudo-randomly (e.g. from the system time)."), Qs), Po), cn(Fn)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), xF), ""), "Separate Connected Components"), "Whether each connected component should be processed separately."), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Svt), ""), "Junction Points"), "This option is not used as option, but as output of the layout algorithms. It is attached to edges and determines the points where junction symbols should be drawn in order to represent hyperedges with orthogonal routing. Whether such points are computed depends on the chosen layout algorithm and edge routing style. The points are put into the vector chain with no specific order."), x9t), hb), i9t), cn(Ag)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), $vt), ""), "Comment Box"), "Whether the node should be regarded as a comment box instead of a regular node. In that case its placement should be similar to how labels are handled. Any edges incident to a comment box specify to which graph elements the comment is related."), !1), Fo), Ya), cn(go)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Ivt), ""), "Hypernode"), "Whether the node should be handled as a hypernode."), !1), Fo), Ya), cn(go)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), LRn), ""), "Label Manager"), "Label managers can shorten labels upon a layout algorithm's request."), hb), xpi), da(Fn, xe(ke(fb, 1), Ct, 160, 0, [wy]))))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), DRn), ""), "Softwrapping Fuzziness"), "Determines the amount of fuzziness to be used when performing softwrapping on labels. The value expresses the percent of overhang that is permitted for each line. If the next line would take up less space than this threshold, it is appended to the current line instead of being placed in a new line."), 0), Ds), Ao), cn(wy)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Rvt), ""), "Margins"), "Margins define additional space around the actual bounds of a graph element. For instance, ports or labels being placed on the outside of a node's border might introduce such a margin. The margin is used to guarantee non-overlap of other graph elements with those ports or labels."), C9t), hb), yxt), cn(go)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), pvt), ""), "No Layout"), "No layout is done for the associated element. This is used to mark parts of a diagram to avoid their inclusion in the layout graph, or to mark parts of the layout graph to prevent layout engines from processing them. If you wish to exclude the contents of a compound node from automatic layout, while the node itself is still considered on its own layer, use the 'Fixed Layout' algorithm for that node."), !1), Fo), Ya), da(go, xe(ke(fb, 1), Ct, 160, 0, [Ag, Y2, wy]))))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), FRn), ""), "Scale Factor"), "The scaling factor to be applied to the corresponding node in recursive layout. It causes the corresponding node's size to be adjusted, and its ports and labels to be sized and placed accordingly after the layout of that node has been determined (and before the node itself and its siblings are arranged). The scaling is not reverted afterwards, so the resulting layout graph contains the adjusted size and position data. This option is currently not supported if 'Layout Hierarchy' is set."), 1), Ds), Ao), cn(go)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), ORn), ""), "Child Area Width"), "The width of the area occupied by the laid out children of a node."), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), zRn), ""), "Child Area Height"), "The height of the area occupied by the laid out children of a node."), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), GZ), ""), $Rn), "Turns topdown layout on and off. If this option is enabled, hierarchical layout will be computed first for the root node and then for its children recursively. Layouts are then scaled down to fit the area provided by their parents. Graphs must follow a certain structure for topdown layout to work properly. {@link TopdownNodeTypes.PARALLEL_NODE} nodes must have children of type {@link TopdownNodeTypes.HIERARCHICAL_NODE} and must define {@link topdown.hierarchicalNodeWidth} and {@link topdown.hierarchicalNodeAspectRatio} for their children. Furthermore they need to be laid out using an algorithm that is a {@link TopdownLayoutProvider}. Hierarchical nodes can also be parents of other hierarchical nodes and can optionally use a {@link TopdownSizeApproximator} to dynamically set sizes during topdown layout. In this case {@link topdown.hierarchicalNodeWidth} and {@link topdown.hierarchicalNodeAspectRatio} should be set on the node itself rather than the parent. The values are then used by the size approximator as base values. Hierarchical nodes require the layout option {@link nodeSize.fixedGraphSize} to be true to prevent the algorithm used there from resizing the hierarchical node. This option is not supported if 'Hierarchy Handling' is set to 'INCLUDE_CHILDREN'"), !1), Fo), Ya), cn(Fn)))), za(n, GZ, Xx, null), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), BRn), ""), "Animate"), "Whether the shift from the old layout to the new computed layout shall be animated."), !0), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), qRn), ""), "Animation Time Factor"), "Factor for computation of animation time. The higher the value, the longer the animation time. If the value is 0, the resulting time is always equal to the minimum defined by 'Minimal Animation Time'."), kt(100)), Qs), Po), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), URn), ""), "Layout Ancestors"), "Whether the hierarchy levels on the path from the selected element to the root of the diagram shall be included in the layout process."), !1), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), GRn), ""), "Maximal Animation Time"), "The maximal time for animations, in milliseconds."), kt(4e3)), Qs), Po), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), WRn), ""), "Minimal Animation Time"), "The minimal time for animations, in milliseconds."), kt(400)), Qs), Po), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), HRn), ""), "Progress Bar"), "Whether a progress bar shall be displayed during layout computations."), !1), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), VRn), ""), "Validate Graph"), "Whether the graph shall be validated before any layout algorithm is applied. If this option is enabled and at least one error is found, the layout process is aborted and a message is shown to the user."), !1), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), ZRn), ""), "Validate Options"), "Whether layout options shall be validated before any layout algorithm is applied. If this option is enabled and at least one error is found, the layout process is aborted and a message is shown to the user."), !0), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), KRn), ""), "Zoom to Fit"), "Whether the zoom level shall be set to view the whole diagram after layout."), !1), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Akt), "box"), "Box Layout Mode"), "Configures the packing mode used by the {@link BoxLayoutProvider}. If SIMPLE is not required (neither priorities are used nor the interactive mode), GROUP_DEC can improve the packing and decrease the area. GROUP_MIXED and GROUP_INC may, in very specific scenarios, work better."), m9t), Da), SSt), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), XRn), "json"), "Shape Coords"), "For layouts transferred into JSON graphs, specify the coordinate system to be used for nodes, ports, and labels of nodes and ports."), k9t), Da), hSt), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), YRn), "json"), "Edge Coords"), "For layouts transferred into JSON graphs, specify the coordinate system to be used for edge route points and edge labels."), v9t), Da), X9t), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), evt), ub), "Comment Comment Spacing"), "Spacing to be preserved between a comment box and other comment boxes connected to the same node. The space left between comment boxes of different nodes is controlled by the node-node spacing."), 10), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), tvt), ub), "Comment Node Spacing"), "Spacing to be preserved between a node and its connected comment boxes. The space left between a node and the comments of another node is controlled by the node-node spacing."), 10), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), nvt), ub), "Components Spacing"), "Spacing to be preserved between pairs of connected components. This option is only relevant if 'separateConnectedComponents' is activated."), 20), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), rvt), ub), "Edge Spacing"), "Spacing to be preserved between any two edges. Note that while this can somewhat easily be satisfied for the segments of orthogonally drawn edges, it is harder for general polylines or splines."), 10), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), d7e), ub), "Edge Label Spacing"), "The minimal distance to be preserved between a label and the edge it is associated with. Note that the placement of a label is influenced by the 'edgelabels.placement' option."), 2), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), e9e), ub), "Edge Node Spacing"), "Spacing to be preserved between nodes and edges."), 10), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), ivt), ub), "Label Spacing"), "Determines the amount of space to be left between two labels of the same graph element."), 0), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), svt), ub), "Label Node Spacing"), "Spacing to be preserved between labels and the border of node they are associated with. Note that the placement of a label is influenced by the 'nodelabels.placement' option."), 5), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), avt), ub), "Horizontal spacing between Label and Port"), "Horizontal spacing to be preserved between labels and the ports they are associated with. Note that the placement of a label is influenced by the 'portlabels.placement' option."), 1), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), ovt), ub), "Vertical spacing between Label and Port"), "Vertical spacing to be preserved between labels and the ports they are associated with. Note that the placement of a label is influenced by the 'portlabels.placement' option."), 1), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), m5), ub), "Node Spacing"), "The minimal distance to be preserved between each two nodes."), 20), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), cvt), ub), "Node Self Loop Spacing"), "Spacing to be preserved between a node and its self loops."), 10), Ds), Ao), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), lvt), ub), "Port Spacing"), "Spacing between pairs of ports of the same node."), 10), Ds), Ao), da(Fn, xe(ke(fb, 1), Ct, 160, 0, [go]))))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), uvt), ub), "Individual Spacing"), "Allows to specify individual spacing values for graph elements that shall be different from the value specified for the element's parent."), hb), jWn), da(go, xe(ke(fb, 1), Ct, 160, 0, [Ag, Y2, wy]))))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Mvt), ub), "Additional Port Space"), "Additional space around the sets of ports on each node side. For each side of a node, this option can reserve additional space before and after the ports on each side. For example, a top spacing of 20 makes sure that the first port on the western and eastern side is 20 units away from the northern border."), H9t), hb), yxt), cn(Fn)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), r9e), tMn), "Layout Partition"), "Partition to which the node belongs. This requires Layout Partitioning to be active. Nodes with lower partition IDs will appear to the left of nodes with higher partition IDs (assuming a left-to-right layout direction)."), Qs), Po), da(Fn, xe(ke(fb, 1), Ct, 160, 0, [go]))))), za(n, r9e, n9e, YGn), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), n9e), tMn), "Layout Partitioning"), "Whether to activate partitioned layout. This will allow to group nodes through the Layout Partition option. a pair of nodes with different partition indices is then placed such that the node with lower index is placed to the left of the other node (with left-to-right layout direction). Depending on the layout algorithm, this may only be guaranteed to work if all nodes have a layout partition configured, or at least if edges that cross partitions are not part of a partition-crossing cycle."), R9t), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), bvt), nMn), "Node Label Padding"), "Define padding for node labels that are placed inside of a node."), E9t), hb), wxt), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), PR), nMn), "Node Label Placement"), "Hints for where node labels are to be placed; if empty, the node label's position is not modified."), A9t), aT), Ic), da(go, xe(ke(fb, 1), Ct, 160, 0, [wy]))))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), _vt), Ale), "Port Alignment"), "Defines the default port distribution for a node. May be overridden for each side individually."), P9t), Da), tz), cn(go)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), vvt), Ale), "Port Alignment (North)"), "Defines how ports on the northern side are placed, overriding the node's general port alignment."), Da), tz), cn(go)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), kvt), Ale), "Port Alignment (South)"), "Defines how ports on the southern side are placed, overriding the node's general port alignment."), Da), tz), cn(go)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), xvt), Ale), "Port Alignment (West)"), "Defines how ports on the western side are placed, overriding the node's general port alignment."), Da), tz), cn(go)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), Cvt), Ale), "Port Alignment (East)"), "Defines how ports on the eastern side are placed, overriding the node's general port alignment."), Da), tz), cn(go)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), S9), T9e), "Node Size Constraints"), "What should be taken into account when calculating a node's size. Empty size constraints specify that a node's size is already fixed and should not be changed."), T9t), aT), iz), cn(go)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), MA), T9e), "Node Size Options"), "Options modifying the behavior of the size constraints set on a node. Each member of the set specifies something that should be taken into account when calculating node sizes. The empty set corresponds to no further modifications."), I9t), aT), gSt), cn(go)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), PA), T9e), "Node Size Minimum"), "The minimal size to which a node can be reduced."), $9t), hb), us), cn(go)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), MR), T9e), "Fixed Graph Size"), "By default, the fixed layout provider will enlarge a graph until it is large enough to contain its children. If this option is set, it won't do so."), !1), Fo), Ya), cn(Fn)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Avt), Q7e), "Edge Label Placement"), "Gives a hint on where to put edge labels."), g9t), Da), Y9t), cn(wy)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Jce), Q7e), "Inline Edge Labels"), "If true, an edge label is placed directly on its edge. May only apply to center edge labels. This kind of label placement is only advisable if the label's rendering is such that it is not crossed by its edge and thus stays legible."), !1), Fo), Ya), cn(wy)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), JRn), "font"), "Font Name"), "Font name used for a label."), oT), Wt), cn(wy)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), QRn), "font"), "Font Size"), "Font size used for a label."), Qs), Po), cn(wy)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), Nvt), $9e), "Port Anchor Offset"), "The offset to the port position where connections shall be attached."), hb), us), cn(Y2)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), Tvt), $9e), "Port Index"), "The index of a port in the fixed order around a node. The order is assumed as clockwise, starting with the leftmost port on the top side. This option must be set if 'Port Constraints' is set to FIXED_ORDER and no specific positions are given for the ports. Additionally, the option 'Port Side' must be defined in this case."), Qs), Po), cn(Y2)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), mvt), $9e), "Port Side"), "The side of a node on which a port is situated. This option must be set if 'Port Constraints' is set to FIXED_SIDE or FIXED_ORDER and no specific positions are given for the ports."), O9t), Da), uc), cn(Y2)))), rn(n, new Kt(tn(en(nn(Xt(Qt(Yt(Jt(new Zt(), dvt), $9e), "Port Border Offset"), "The offset of ports on the node border. With a positive offset the port is moved outside of the node, while with a negative offset the port is moved towards the inside. An offset of 0 means that the port is placed directly on the node border, i.e. if the port side is north, the port's south border touches the nodes's north border; if the port side is east, the port's west border touches the nodes's east border; if the port side is south, the port's north border touches the node's south border; if the port side is west, the port's east border touches the node's west border."), Ds), Ao), cn(Y2)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), jR), Nkt), "Port Label Placement"), "Decides on a placement method for port labels; if empty, the node label's position is not modified."), D9t), aT), Yde), cn(go)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), yvt), Nkt), "Port Labels Next to Port"), "Use 'portLabels.placement': NEXT_TO_PORT_OF_POSSIBLE."), !1), Fo), Ya), cn(go)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), wvt), Nkt), "Treat Port Labels as Group"), "If this option is true (default), the labels of a port will be treated as a group when it comes to centering them next to their port. If this option is false, only the first label will be centered next to the port, with the others being placed below. This only applies to labels of eastern and western ports and will have no effect if labels are not placed next to their port."), !0), Fo), Ya), cn(go)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), E9e), GR), "Number of size categories"), "Defines the number of categories to use for the FIXED_INTEGER_RATIO_BOXES size approximator."), kt(3)), Qs), Po), cn(Fn)))), za(n, E9e, A9e, lWn), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), $kt), GR), "Weight of a node containing children for determining the graph size"), "When determining the graph size for the size categorisation, this value determines how many times a node containing children is weighted more than a simple node. For example setting this value to four would result in a graph containing a simple node and a hierarchical node to be counted as having a size of five."), kt(4)), Qs), Po), cn(Fn)))), za(n, $kt, E9e, null), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), WZ), GR), "Topdown Scale Factor"), "The scaling factor to be applied to the nodes laid out within the node in recursive topdown layout. The difference to 'Scale Factor' is that the node itself is not scaled. This value has to be set on hierarchical nodes."), 1), Ds), Ao), cn(Fn)))), za(n, WZ, Xx, oWn), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), A9e), GR), "Topdown Size Approximator"), "The size approximator to be used to set sizes of hierarchical nodes during topdown layout. The default value is null, which results in nodes keeping whatever size is defined for them e.g. through parent parallel node or by manually setting the size."), null), hb), ypi), cn(go)))), za(n, A9e, Xx, sWn), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), HZ), GR), "Topdown Hierarchical Node Width"), "The fixed size of a hierarchical node when using topdown layout. If this value is set on a parallel node it applies to its children, when set on a hierarchical node it applies to the node itself."), 150), Ds), Ao), da(Fn, xe(ke(fb, 1), Ct, 160, 0, [go]))))), za(n, HZ, Xx, null), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), VZ), GR), "Topdown Hierarchical Node Aspect Ratio"), "The fixed aspect ratio of a hierarchical node when using topdown layout. Default is 1/sqrt(2). If this value is set on a parallel node it applies to its children, when set on a hierarchical node it applies to the node itself."), 1.414), Ds), Ao), da(Fn, xe(ke(fb, 1), Ct, 160, 0, [go]))))), za(n, VZ, Xx, null), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Xx), GR), "Topdown Node Type"), "The different node types used for topdown layout. If the node type is set to {@link TopdownNodeTypes.PARALLEL_NODE} the algorithm must be set to a {@link TopdownLayoutProvider} such as {@link TopdownPacking}. The {@link nodeSize.fixedGraphSize} option is technically only required for hierarchical nodes."), null), Da), ySt), cn(go)))), za(n, Xx, MR, null), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Ikt), GR), "Topdown Scale Cap"), "Determines the upper limit for the topdown scale factor. The default value is 1.0 which ensures that nested children never end up appearing larger than their parents in terms of unit sizes such as the font size. If the limit is larger, nodes will fully utilize the available space, but it is counteriniuitive for inner nodes to have a larger scale than outer nodes."), 1), Ds), Ao), cn(Fn)))), za(n, Ikt, Xx, aWn), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), hvt), rMn), "Activate Inside Self Loops"), "Whether this node allows to route self loops inside of it instead of around it. If set to true, this will make the node a compound node if it isn't already, and will require the layout algorithm to support compound nodes with hierarchical ports."), !1), Fo), Ya), cn(go)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), gvt), rMn), "Inside Self Loop"), "Whether a self loop should be routed inside a node instead of around that node."), !1), Fo), Ya), cn(Ag)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), Evt), "edge"), "Edge Thickness"), "The thickness of an edge. This is a hint on the line width used to draw an edge, possibly requiring more space to be reserved for it."), 1), Ds), Ao), cn(Ag)))), rn(n, new Kt(tn(en(nn(yn(Xt(Qt(Yt(Jt(new Zt(), eMn), "edge"), "Edge Type"), "The type of an edge. This is usually used for UML class diagrams, where associations must be handled differently from generalizations."), w9t), Da), rSt), cn(Ag)))), LI(n, new X7(II(iE(rE(new b7(), Yn), "Layered"), 'The layer-based method was introduced by Sugiyama, Tagawa and Toda in 1981. It emphasizes the direction of edges by pointing as many edges as possible into the same direction. The nodes are arranged in layers, which are sometimes called "hierarchies", and then reordered such that the number of edge crossings is minimized. Afterwards, concrete coordinates are computed for the nodes and edge bend points.'))), LI(n, new X7(II(iE(rE(new b7(), "org.eclipse.elk.orthogonal"), "Orthogonal"), `Orthogonal methods that follow the "topology-shape-metrics" approach by Batini, Nardelli and Tamassia '86. The first phase determines the topology of the drawing by applying a planarization technique, which results in a planar representation of the graph. The orthogonal shape is computed in the second phase, which aims at minimizing the number of edge bends, and is called orthogonalization. The third phase leads to concrete coordinates for nodes and edge bend points by applying a compaction method, thus defining the metrics.`))), LI(n, new X7(II(iE(rE(new b7(), fd), "Force"), "Layout algorithms that follow physical analogies by simulating a system of attractive and repulsive forces. The first successful method of this kind was proposed by Eades in 1984."))), LI(n, new X7(II(iE(rE(new b7(), "org.eclipse.elk.circle"), "Circle"), "Circular layout algorithms emphasize cycles or biconnected components of a graph by arranging them in circles. This is useful if a drawing is desired where such components are clearly grouped, or where cycles are shown as prominent OPTIONS of the graph."))), LI(n, new X7(II(iE(rE(new b7(), mRn), "Tree"), "Specialized layout methods for trees, i.e. acyclic graphs. The regular structure of graphs that have no undirected cycles can be emphasized using an algorithm of this type."))), LI(n, new X7(II(iE(rE(new b7(), "org.eclipse.elk.planar"), "Planar"), "Algorithms that require a planar or upward planar graph. Most of these algorithms are theoretically interesting, but not practically usable."))), LI(n, new X7(II(iE(rE(new b7(), gf), "Radial"), "Radial layout algorithms usually position the nodes of the graph on concentric circles."))), myt((new gVe(), n)), $yt((new hVe(), n)), O0t((new bVe(), n));
                }, "ijd");
                var sT,
                  zGn,
                  p9t,
                  SM,
                  BGn,
                  qGn,
                  m9t,
                  B5,
                  q5,
                  UGn,
                  YK,
                  f9t,
                  JK,
                  Tk,
                  h9t,
                  $Ae,
                  IAe,
                  g9t,
                  b9t,
                  y9t,
                  GGn,
                  w9t,
                  WGn,
                  nS,
                  _9t,
                  HGn,
                  QK,
                  NAe,
                  eX,
                  RAe,
                  VGn,
                  v9t,
                  ZGn,
                  k9t,
                  rS,
                  x9t,
                  EM,
                  C9t,
                  S9t,
                  E9t,
                  iS,
                  A9t,
                  $k,
                  T9t,
                  U5,
                  aS,
                  $9t,
                  R_,
                  I9t,
                  Wde,
                  tX,
                  c0,
                  N9t,
                  KGn,
                  R9t,
                  XGn,
                  YGn,
                  M9t,
                  P9t,
                  MAe,
                  PAe,
                  jAe,
                  LAe,
                  j9t,
                  Bp,
                  XO,
                  L9t,
                  DAe,
                  FAe,
                  G5,
                  D9t,
                  F9t,
                  oS,
                  O9t,
                  cT,
                  nX,
                  OAe,
                  W5,
                  JGn,
                  zAe,
                  QGn,
                  eWn,
                  tWn,
                  nWn,
                  z9t,
                  B9t,
                  lT,
                  q9t,
                  Hde,
                  U9t,
                  G9t,
                  J2,
                  rWn,
                  W9t,
                  H9t,
                  V9t,
                  AM,
                  H5,
                  TM,
                  uT,
                  iWn,
                  aWn,
                  Vde,
                  oWn,
                  Zde,
                  sWn,
                  cWn,
                  lWn,
                  uWn,
                  bda = U(Ku, "CoreOptions", 689);
                O(86, 23, {
                  3: 1,
                  35: 1,
                  23: 1,
                  86: 1
                }, kL);
                var gb,
                  Jc,
                  rl,
                  bb,
                  vf,
                  YO = Fr(Ku, "Direction", 86, Jr, H1n, omn),
                  dWn;
                O(278, 23, {
                  3: 1,
                  35: 1,
                  23: 1,
                  278: 1
                }, ZG);
                var Kde,
                  rX,
                  Z9t,
                  K9t,
                  X9t = Fr(Ku, "EdgeCoords", 278, Jr, h1n, smn),
                  pWn;
                O(279, 23, {
                  3: 1,
                  35: 1,
                  23: 1,
                  279: 1
                }, Kre);
                var $M,
                  V5,
                  IM,
                  Y9t = Fr(Ku, "EdgeLabelPlacement", 279, Jr, pbn, cmn),
                  mWn;
                O(222, 23, {
                  3: 1,
                  35: 1,
                  23: 1,
                  222: 1
                }, KG);
                var NM,
                  iX,
                  dT,
                  BAe,
                  qAe = Fr(Ku, "EdgeRouting", 222, Jr, g1n, amn),
                  fWn;
                O(327, 23, {
                  3: 1,
                  35: 1,
                  23: 1,
                  327: 1
                }, VI);
                var J9t,
                  Q9t,
                  eSt,
                  tSt,
                  UAe,
                  nSt,
                  rSt = Fr(Ku, "EdgeType", 327, Jr, L0n, gmn),
                  hWn;
                O(973, 1, cb, gVe), w.tf = i(function (n) {
                  myt(n);
                }, "ukd");
                var iSt,
                  aSt,
                  oSt,
                  sSt,
                  gWn,
                  cSt,
                  JO,
                  yda = U(Ku, "FixedLayouterOptions", 973);
                O(974, 1, {}, zUe), w.uf = i(function () {
                  var n;
                  return n = new KUe(), n;
                }, "wkd"), w.vf = i(function (n) {}, "xkd");
                var wda = U(Ku, "FixedLayouterOptions/FixedFactory", 974);
                O(347, 23, {
                  3: 1,
                  35: 1,
                  23: 1,
                  347: 1
                }, Xre);
                var Q2,
                  Xde,
                  QO,
                  lSt = Fr(Ku, "HierarchyHandling", 347, Jr, mbn, bmn),
                  bWn,
                  ypi = Oa(Ku, "ITopdownSizeApproximator");
                O(292, 23, {
                  3: 1,
                  35: 1,
                  23: 1,
                  292: 1
                }, XG);
                var l0,
                  M_,
                  aX,
                  oX,
                  yWn = Fr(Ku, "LabelSide", 292, Jr, b1n, hmn),
                  wWn;
                O(96, 23, {
                  3: 1,
                  35: 1,
                  23: 1,
                  96: 1
                }, x6);
                var _y,
                  Dh,
                  ih,
                  Fh,
                  Dm,
                  Oh,
                  ah,
                  u0,
                  zh,
                  Ic = Fr(Ku, "NodeLabelPlacement", 96, Jr, Dyn, dmn),
                  _Wn;
                O(257, 23, {
                  3: 1,
                  35: 1,
                  23: 1,
                  257: 1
                }, xL);