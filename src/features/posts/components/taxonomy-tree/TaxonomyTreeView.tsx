import type { TaxonomyKey } from "../../model/taxonomy/taxonomyKey";
import "./TaxonomyTreeView.css";
import type { NodeProps, Props } from "./types";


function pathKey(path: TaxonomyKey[]) {
    return path.join(">");
}

export function TaxonomyTreeView({
    roots,
    selectedPath,
    expanded,
    onToggleExpand,
    onSelectPath
}: Props) {
    return (
        <nav className="taxonomy-tree" aria-label="Taxonomy">
            <ul className="taxonomy-tree__list">
                {roots.map((root) => (
                    <TreeNode
                        key={root.key}
                        node={root}
                        path={[root.key]}
                        selectedPath={selectedPath}
                        expanded={expanded}
                        onToggleExpand={onToggleExpand}
                        onSelectPath={onSelectPath}
                    />
                ))}
            </ul>
        </nav>
    )
}

function TreeNode({
    node,
    path,
    selectedPath,
    expanded,
    onToggleExpand,
    onSelectPath,
}: NodeProps) {
    const hasChildren = !!node.children && Object.keys(node.children).length > 0;
    const isExpanded = expanded.has(pathKey(path));
    const isSelected = pathKey(path) === pathKey(selectedPath);

    return (
        <li className="taxonomy-tree__item">
            <div className={`taxonomy-tree__row ${isSelected ? "is-selected" : ""}`}>
                {hasChildren ? (
                    <button
                        type="button"
                        className="taxonomy-tree__chevron"
                        onClick={() => onToggleExpand(path)}
                        aria-label={isExpanded ? "Collapse" : "Expand"}
                    >
                        {isExpanded ? "▾" : "▸"}
                    </button>
                ) : (
                    <span className="taxonomy-tree__chevron-spacer" aria-hidden="true" />
                )}

                <button
                    type="button"
                    className="taxonomy-tree__label"
                    onClick={() => onSelectPath(path)}
                >
                    {node.label}
                </button>
            </div>

            {hasChildren && isExpanded ? (
                <ul className="taxonomy-tree__list taxonomy-tree__list--child">
                    {Object.values(node.children!).map((child) => (
                        <TreeNode
                            key={child.key}
                            node={child}
                            path={[...path, child.key]}
                            selectedPath={selectedPath}
                            expanded={expanded}
                            onToggleExpand={onToggleExpand}
                            onSelectPath={onSelectPath} 
                        />
                    ))}
                </ul>
            ) : null}
        </li>
    )
}