export const BookTab = {
    MATH: "math",
    PROGRAMING: "programing",
    FITNESS: "fitness",
    DATA_SCIENCE: "data_science"
}

export type BookTab = typeof BookTab[keyof typeof BookTab];



export const BookCategory = {
    // math
    ANALYSIS: "analysis",
    ALGEBRA: "algebra",
    GEOMETRY: "geometry",

    // programing
    FRONTEND: "frontend",
    BAKEND: "backend",
    DATABASE: "database",
    INFRA: "infra"
}

export type BookCategory = typeof BookCategory[keyof typeof BookCategory];