import type { Book } from "../types";
import Book1 from "../images/cards/beihaghi.jpg";
import Book2 from "../images/cards/bofkor.jpg";
import Book3 from "../images/cards/ensan.jpg";
import Book4 from "../images/cards/kelider.jpg";
import Book5 from "../images/cards/kherad.jpg";
import Book6 from "../images/cards/shazdeh.jpg";
import Book7 from "../images/cards/sofi.jpg";
import Book8 from "../images/cards/sovashon.jpg";
import Book9 from "../images/cards/tafakor.jpg";
import Book10 from "../images/cards/zaman.jpg";

function make(
  id: string,
  coverUrl: string,
  title: string,
  author: string,
  category: string,
  isbn: string,
  rating: number,
  totalCopies: number,
  availableCopies: number
): Book {
  return {
    id,
    coverUrl,
    title,
    author,
    category,
    isbn,
    rating,
    totalCopies,
    availableCopies,
  };
}

export const seedBooks: Book[] = [
  make(
    "1",
    Book1,
    "تاریخ بیهقی",
    "ابوالفضل بیهقی",
    "تاریخ",
    "978-964-445-571-4",
    4.5,
    3,
    2
  ),
  make(
    "2",
    Book2,
    "بوف کور",
    "صادق هدایت",
    "ادبیات",
    "978-914-455-871-4",
    4.7,
    2,
    2
  ),
  make(
    "3",
    Book3,
    "انسان در جستجوی معنا",
    "ویکتور فرانکل",
    "روانشناسی",
    "478-564-445-571-8",
    4,
    2,
    0
  ),
  make(
    "4",
    Book4,
    "کلیدر",
    "محمود دولت‌آبادی",
    "ادبیات",
    "978-978-485-551-1",
    4.2,
    3,
    3
  ),
  make(
    "5",
    Book5,
    "انسان خردمند",
    "یووال نوح هراری",
    "تاریخ",
    "578-974-845-571-2",
    4.5,
    4,
    3
  ),
  make(
    "6",
    Book6,
    "شازده کوچولو",
    "آنتوان دو سنت‌اگزوپری",
    "کودک",
    "288-184-495-571-9",
    4.9,
    3,
    3
  ),
  make(
    "7",
    Book7,
    "جهان سوفی",
    "یوستین گردر",
    "فلسفه",
    "478-564-445-571-5",
    3.9,
    2,
    0
  ),
  make(
    "8",
    Book8,
    "سووشون",
    "سیمین دانشور",
    "ادبیات",
    "788-164-545-571-4",
    4.2,
    3,
    2
  ),
  make(
    "9",
    Book9,
    "تفکر، سریع و کند",
    "دنیل کانمن",
    "روانشناسی",
    "258-864-475-171-4",
    4.5,
    2,
    0
  ),
  make(
    "10",
    Book10,
    "تاریخچه زمان",
    "استیون هاوکینگ",
    "علمی",
    "278-164-475-171-6",
    3.7,
    3,
    3
  ),
];
