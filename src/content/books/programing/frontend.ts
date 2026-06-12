import type { Book } from "../types";
import { BookTab, BookCategory } from "../booksTaxonomy";

export const FrontendBooks: Book[] = [
    {
        id: "frontend-1",
        tab: BookTab.PROGRAMING,
        category: BookCategory.FRONTEND,
        title: "Vue3 フロントエンド開発の教科書",
        description: "",
        author: "山田 祥寛",
        imageSrc: "/images/books/programing/frontend/frontend-1.jpg",
        tags: [
            { label: "FrontEnd" },
            { label: "Vue3" }
        ],
        rating: 4.5,
        buttonHref: "https://www.amazon.co.jp/Vue-3-%E3%83%95%E3%83%AD%E3%83%B3%E3%83%88%E3%82%A8%E3%83%B3%E3%83%89%E9%96%8B%E7%99%BA%E3%81%AE%E6%95%99%E7%A7%91%E6%9B%B8-WINGS%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88-%E9%BD%8A%E8%97%A4-%E6%96%B0%E4%B8%89/dp/4297130726/ref=sr_1_2?adgrpid=1326013658147116&dib=eyJ2IjoiMSJ9.ezSyMMY5unVJXY9sNi1G1EQXoYcCn62mAarAFI6EFsHzXJYiGNYYPiAr1cVfZB_EhTqxBBEdWkv-f-AgSa0hbnJxwr5Ozve_hvmAO-M-0R7AS1Acdmoy1FZ8aBzAIhMHp149ECbEMhYkAl_ePUqyeJ8CtCrH0aF5Ayl7zrwjACOTsiVfXBGkiQQKDC_282xGkN9lJvxw0ZF2dbJCWc3OzlA3GRuzUUCXaErJeD258-Z8r3BWs337yqWf8xqs7yOtoZgdWxJdJ9giO4lMMqBtCe7EgxJ4R7ynQPNHALpqUYU.gLWFIe1tppxFXNcmjql_kRKRjPyfAD_Wi8d4CW-q6fE&dib_tag=se&hvadid=82876095116192&hvbmt=be&hvdev=c&hvlocphy=139766&hvnetw=o&hvqmt=e&hvtargid=kwd-82877259732687%3Aloc-96&hydadcr=4771_13475262&jp-ad-ap=0&keywords=vue+3+%E6%9C%AC&mcid=8742b229808e39bca6c71c8dbdba0c9c&msclkid=703d7976df4f1cf1eea110d6ba413f41&qid=1772119312&sr=8-2",
    },
]