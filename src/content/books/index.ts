import type { Book } from "./types";

import { AlgebraBooks } from "./mathematics/algebra";
import { AnalysisBooks } from "./mathematics/analysis";
import { FrontendBooks } from "./programing/frontend";

export const books: Book[] = [
    ...AlgebraBooks,
    ...AnalysisBooks,
    ...FrontendBooks
]