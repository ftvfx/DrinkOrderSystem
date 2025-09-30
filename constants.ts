import type { MenuCategory, Topping } from './types';

// IMPORTANT: Replace this with your actual Google Apps Script Web App URL
export const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyoWx7qGktBYc2IBvYQoKfLdRKyYDtoxK0xOcGENwJdD39GXpqRWXH_oW07jU97BM0N/exec';

// IMPORTANT: Replace this with your actual Google Sheet URL for easy access from the admin dashboard
export const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1v6uP-cIYZYCD3_68nD_HgnojfXL_R4hlK2gKsCAvdZw/edit';


export const MENU_DATA: MenuCategory[] = [
  {
    category: "飲中甜品 DRINKING DESSERT",
    items: [
      { name: "巨峰葡萄冰沙", price: 95, notes: "10-6月" },
      { name: "芝芝葡萄果粒", price: 95, notes: "10-6月" },
      { name: "葡萄果粒波波", price: 95, notes: "10-6月" },
      { name: "酪梨甘露", price: 90, notes: "5-9月" },
      { name: "楊枝甘露2.0", price: 90, notes: "5-9月" },
      { name: "芝芝芒果果粒", price: 95, notes: "5-9月" },
      { name: "芒果果粒波波", price: 95, notes: "5-9月" },
      { name: "芝芝草莓果粒", price: 95, notes: "2-3月" },
      { name: "草莓果粒波波", price: 95, notes: "2-3月" },
      { name: "芋泥波波鮮奶2.0", price: 90, notes: "11-3月" },
      { name: "蕃茄梅蜜", price: 75, notes: "4-7月" },
      { name: "蕃茄梅蜜波波", price: 85, notes: "4-7月" },
    ],
  },
  {
    category: "芝芝系列 CHEESE TEA",
    items: [
      { name: "芝芝金萱/錫蘭紅茶", price: 55 },
      { name: "芝芝雙Q", price: 65 },
      { name: "芝芝翡翠綠茶", price: 60 },
      { name: "芝芝錫蘭奶茶", price: 75 },
      { name: "芝芝阿華田", price: 80 },
    ],
  },
  {
    category: "濃醇系列 MILK TEA",
    items: [
      { name: "蜜桃奶茶", price: 65 },
      { name: "錫蘭奶茶", price: 55 },
      { name: "波霸奶茶", price: 55 },
      { name: "仙草凍奶茶", price: 55 },
      { name: "玫瑰奶茶", price: 65 },
      { name: "阿華田", price: 60 },
    ],
  },
  {
    category: "果粒茶系列 FRESH FRUIT",
    items: [
      { name: "香橙果粒茶", price: 85 },
      { name: "柳橙果粒茶", price: 80 },
      { name: "葡萄柚果粒茶", price: 80 },
      { name: "葡萄柚果粒蜜茶", price: 80 },
      { name: "柳橙芒果果粒茶", price: 80, notes: "5-9月" },
    ],
  },
  {
    category: "原味茶 ORIGINAL TEA",
    items: [
      { name: "紅玉烏龍", price: 45 },
      { name: "高山金萱茶", price: 40 },
      { name: "翡翠綠茶", price: 40 },
      { name: "錫蘭紅茶", price: 40 },
      { name: "蜜桃紅茶", price: 45 },
      { name: "紅萱雙Q", price: 55 },
      { name: "金萱雙Q", price: 50 },
    ],
  },
  {
    category: "鮮果茶飲 FRESH JUICE",
    items: [
      { name: "柚香紅萱", price: 75 },
      { name: "橙香紅萱", price: 75 },
      { name: "百香雙Q果", price: 65 },
      { name: "百香綠茶", price: 65 },
      { name: "百香多多", price: 70 },
      { name: "翡翠柳橙", price: 70 },
      { name: "冰萃檸檬", price: 55 },
      { name: "蜂蜜檸檬", price: 65 },
      { name: "柚香翡翠", price: 70 },
    ],
  },
  {
    category: "鮮奶系列 FRESH MILK",
    items: [
      { name: "紅茶拿鐵", price: 70 },
      { name: "波霸紅茶拿鐵", price: 70 },
      { name: "仙草凍紅茶拿鐵", price: 70 },
      { name: "阿華田拿鐵", price: 70 },
      { name: "玫瑰紅茶拿鐵", price: 75 },
    ],
  },
  {
    category: "寶石系列 GEM SERIES (無咖啡因)",
    items: [{ name: "蕎麥寶石", price: 45 }],
  },
  {
    category: "經典特調 CLASSIC SIGNATURE",
    items: [
      { name: "梅子冰茶", price: 45 },
      { name: "梅子綠茶", price: 55 },
      { name: "多多綠茶", price: 55 },
    ],
  },
];

export const TOPPINGS: Topping[] = [
  { name: "波霸", price: 10 },
  { name: "雙Q果", price: 10 },
  { name: "椰果", price: 10 },
  { name: "仙草凍", price: 10 },
  { name: "綠茶凍", price: 10 },
  { name: "芝芝", price: 20 },
];

export const SWEETNESS_LEVELS: string[] = ["正常", "八分", "半糖", "三分", "一分", "無糖"];
export const ICE_LEVELS: string[] = ["正常冰", "少冰", "微冰", "去冰"];