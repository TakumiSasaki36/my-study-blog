import type { TaxonomyKey } from "./taxonomyKey";
import { TaxonomyLabel } from "./taxonomyLabel";



export function resolveTaxonomyLabels(path: TaxonomyKey[]): string[] {
    return path.map((k) => TaxonomyLabel[k]);
}