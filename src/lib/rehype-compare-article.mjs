// Rehype plugin, only for files in src/content/compare/ (blog posts are untouched):
// - tables get accessible headers (th scope="col" / scope="row") and a horizontal-scroll wrapper
// - external links open in a new tab with rel="noopener"
const walk = (node, fn, parent = null, index = 0) => {
	fn(node, parent, index);
	if (node.children) [...node.children].forEach((c, i) => walk(c, fn, node, i));
};
const text = (n) => (n.type === 'text' ? n.value : (n.children || []).map(text).join(''));

export default function rehypeCompareArticle() {
	return (tree, file) => {
		if (!String(file.path || '').includes('/src/content/compare/')) return;
		walk(tree, (node, parent, index) => {
			if (node.type !== 'element') return;
			if (node.tagName === 'a' && /^https?:\/\//.test(node.properties?.href || '')) {
				node.properties.target = '_blank';
				node.properties.rel = 'noopener';
			}
			if (node.tagName === 'table' && parent) {
				walk(node, (n) => {
					if (n.type !== 'element') return;
					if (n.tagName === 'thead') {
						for (const th of (n.children || []).flatMap((tr) => tr.children || []).filter((c) => c.tagName === 'th')) {
							th.properties = { ...th.properties, scope: 'col' };
							// An empty corner cell has no accessible name; give it a hidden label.
							if (!text(th).trim()) {
								th.children = [{ type: 'element', tagName: 'span', properties: { className: ['sr-only'] }, children: [{ type: 'text', value: 'Feature' }] }];
							}
						}
					}
					if (n.tagName === 'tbody') {
						for (const tr of (n.children || []).filter((c) => c.tagName === 'tr')) {
							const first = (tr.children || []).find((c) => c.tagName === 'td');
							if (first) {
								first.tagName = 'th';
								first.properties = { ...first.properties, scope: 'row' };
							}
						}
					}
				});
				parent.children[index] = {
					type: 'element',
					tagName: 'div',
					properties: { className: ['table-scroll'], role: 'region', ariaLabel: 'Comparison table, scrolls sideways on small screens', tabIndex: 0 },
					children: [node],
				};
			}
		});
	};
}
