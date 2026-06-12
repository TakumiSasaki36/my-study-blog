import type { TaxonomyNode } from "../../model/taxonomy/taxonomy";
import { TaxonomyKey } from "../../model/taxonomy/taxonomyKey";

export type Props = {
    roots: TaxonomyNode[];
    selectedPath: TaxonomyKey[];
    expanded: Set<string>;
    onToggleExpand: (path: TaxonomyKey[]) => void;
    onSelectPath: (path: TaxonomyKey[]) => void;
}

export type NodeProps = {
    node: TaxonomyNode;
    path: TaxonomyKey[];
    selectedPath: TaxonomyKey[];
    expanded: Set<string>;
    onToggleExpand: (path: TaxonomyKey[]) => void;
    onSelectPath: (path: TaxonomyKey[]) => void;
}