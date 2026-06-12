import type { Book } from "../types";
import { BookTab, BookCategory } from "../booksTaxonomy";


export const AlgebraBooks: Book[] = [
    {
        id: "algebra-1",
        tab: BookTab.MATH,
        category: BookCategory.ALGEBRA,
        title: "線型代数入門",
        description: "個人的には，Jordan 標準系の理論を単因子論により解説してるのが特徴的です．",
        author: "斎藤 正彦",
        imageSrc: "/images/books/math/algebra/algebra-1.jpg",
        tags: [
            { label: "線形代数学" },
            { label: "入門書" }
        ],
        rating: 5.0,
        buttonHref: "https://www.amazon.co.jp/%E7%B7%9A%E5%9E%8B%E4%BB%A3%E6%95%B0%E5%85%A5%E9%96%80-%E5%9F%BA%E7%A4%8E%E6%95%B0%E5%AD%A61-%E9%BD%8B%E8%97%A4-%E6%AD%A3%E5%BD%A6/dp/4130620010/ref=sr_1_1_sspa?adgrpid=1317217592663412&dib=eyJ2IjoiMSJ9.2BsyWosPx5LTu4pw0eP0yiZWzmRtF02040PTYWqyKKpVfbHhp2poU0LZujB20XI6ysII5n8eoL91IKnUbzioICMpAnOT0oH02HUys5QKd3qKrae-AZOCM8C6WAqXwTKtNm14GYlzg-VEqw1aeHPV4GGCd6KaIfz8Zak_cr0VHW3JFzGy_e40GNOLeK4SDM3gd4lJ28DwN15tb1NhVi0d8WhChxeDCkYf6Q8z6vP00hoi8Ly5wBJ8NDFov6Jr1U9r0O0GxwwCE-MEwHmcB2KpH9FNfM6c1CPV7eUFC06zH2Y.X-1aAZo83GHDfJk42Cs42tWxBlWhug9-r-Cx9H80Sl8&dib_tag=se&hvadid=82326341735617&hvbmt=be&hvdev=c&hvlocphy=139766&hvnetw=o&hvqmt=e&hvtargid=kwd-82327546067557%3Aloc-96&hydadcr=13894_13695598&jp-ad-ap=0&keywords=%E7%B7%9A%E5%BD%A2%E4%BB%A3%E6%95%B0%E5%85%A5%E9%96%80&mcid=8ca378031af7324b89f34604e17e11e7&msclkid=8bb2b0d53f3b16f31f87d97573c96e3e&qid=1772114035&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1",
    },
    {
        id: "algebra-2",
        tab: BookTab.MATH,
        category: BookCategory.ALGEBRA,
        title: "線型代数学",
        description: "",
        author: "佐竹 一郎",
        imageSrc: "/images/books/math/algebra/algebra-2.jpg",
        tags: [
            { label: "線形代数学" },
            { label: "入門書" }
        ],
        rating: 5.0,
        buttonHref: "https://www.amazon.co.jp/%E7%B7%9A%E5%9E%8B%E4%BB%A3%E6%95%B0%E5%AD%A6-%E6%96%B0%E8%A3%85%E7%89%88-%E6%95%B0%E5%AD%A6%E9%81%B8%E6%9B%B8-%E4%BD%90%E6%AD%A6-%E4%B8%80%E9%83%8E/dp/4785313161/ref=sr_1_6?adgrpid=1320516114789495&dib=eyJ2IjoiMSJ9.p-6sdAsAe0qyABfbBF35-sf4TrqpUjaGVKAvALzZKpRJSi3ZJjW25452jy43fcWhSGHBu8pgEr9Ii1CyaqoRqzi3hFDYRgJ2NqkTNx-1WulkOt8tZifAZHbBKPvbOs4dtw8TqoqOAZ6t1I0IHFfZKpFw--eKTQrudoUHHb6PD1Q9Rzs_4MBOVQHLWg_75Dt7BU1_AwoEyqGwc1B0luFlzhgBlMbFGbLQAvLTA4MSwRSyIvGRJFId9Qu5ysKNIAGsL0Qb7eHBhKuG9RWDMVCWLu84S6YqPwX7ygMXs_ve0lU.2H8HoPb5IhknHRBUfB69quFcxSU_uyycVm1ReEHIR90&dib_tag=se&hvadid=82532499924596&hvbmt=be&hvdev=c&hvlocphy=139766&hvnetw=o&hvqmt=e&hvtargid=kwd-82533675928096%3Aloc-96&hydadcr=13893_13695522&jp-ad-ap=0&keywords=%E7%B7%9A%E5%BD%A2%E4%BB%A3%E6%95%B0%E5%AD%A6&mcid=b19e906d6e053cc4b72b6d2d03c5a07d&msclkid=bc7c5adb44b91e1e12fb337b141f0cf2&qid=1772114092&sr=8-6",
    },
    {
        id: "algebra-3",
        tab: BookTab.MATH,
        category: BookCategory.ALGEBRA,
        title: "Jordan 標準系と単因子論",
        description: `
            齋藤正彦の線型代数入門，佐竹一郎の線形代数学を一通り理解した後に読むと Jordan 標準系の理論が深く理解できると思います.
            単因子論による Jordan 標準系, 一般固有空間分解による Jordan 標準系の手法が二通り記載されています．
            杉浦光男の丁寧な証明が理解を深めるおすすめの一冊です．
            `,
        author: "杉浦 光男",
        imageSrc: "/images/books/math/algebra/algebra-3.jpg",
        tags: [
            { label: "線形代数学" },
            { label: "入門書" }
        ],
        rating: 5.0,
        buttonHref: "https://www.amazon.co.jp/%E7%B7%9A%E5%9E%8B%E4%BB%A3%E6%95%B0%E5%AD%A6-%E6%96%B0%E8%A3%85%E7%89%88-%E6%95%B0%E5%AD%A6%E9%81%B8%E6%9B%B8-%E4%BD%90%E6%AD%A6-%E4%B8%80%E9%83%8E/dp/4785313161/ref=sr_1_6?adgrpid=1320516114789495&dib=eyJ2IjoiMSJ9.p-6sdAsAe0qyABfbBF35-sf4TrqpUjaGVKAvALzZKpRJSi3ZJjW25452jy43fcWhSGHBu8pgEr9Ii1CyaqoRqzi3hFDYRgJ2NqkTNx-1WulkOt8tZifAZHbBKPvbOs4dtw8TqoqOAZ6t1I0IHFfZKpFw--eKTQrudoUHHb6PD1Q9Rzs_4MBOVQHLWg_75Dt7BU1_AwoEyqGwc1B0luFlzhgBlMbFGbLQAvLTA4MSwRSyIvGRJFId9Qu5ysKNIAGsL0Qb7eHBhKuG9RWDMVCWLu84S6YqPwX7ygMXs_ve0lU.2H8HoPb5IhknHRBUfB69quFcxSU_uyycVm1ReEHIR90&dib_tag=se&hvadid=82532499924596&hvbmt=be&hvdev=c&hvlocphy=139766&hvnetw=o&hvqmt=e&hvtargid=kwd-82533675928096%3Aloc-96&hydadcr=13893_13695522&jp-ad-ap=0&keywords=%E7%B7%9A%E5%BD%A2%E4%BB%A3%E6%95%B0%E5%AD%A6&mcid=b19e906d6e053cc4b72b6d2d03c5a07d&msclkid=bc7c5adb44b91e1e12fb337b141f0cf2&qid=1772114092&sr=8-6",
    },
    {
        id: "algebra-4",
        tab: BookTab.MATH,
        category: BookCategory.ALGEBRA,
        title: "線型代数演習",
        description: "",
        author: "斎藤 正彦",
        imageSrc: "/images/books/math/algebra/algebra-4.jpg",
        tags: [
            { label: "線形代数学" },
            { label: "演習書" }
        ],
        rating: 4.0,
        buttonHref: "https://www.amazon.co.jp/Jordan%E6%A8%99%E6%BA%96%E5%BD%A2%E3%81%A8%E5%8D%98%E5%9B%A0%E5%AD%90%E8%AB%96-II-%EF%BC%88%E5%B2%A9%E6%B3%A2%E8%AC%9B%E5%BA%A7%E5%9F%BA%E7%A4%8E%E6%95%B0%E5%AD%A6%E3%80%81-%E7%B7%9A%E5%9E%8B%E4%BB%A3%E6%95%B02%EF%BC%89-%E6%9D%89%E6%B5%A6%E5%85%89%E5%A4%AB/dp/B09X71L1SJ",
    },
]