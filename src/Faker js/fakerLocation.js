import {faker} from "@faker-js/faker"

const iranProvinces = [
    "تهران",
    "اصفهان",
    "خراسان رضوی",
    "خراسان شمالی",
    "خراسان جنوبی",
    "آذربایجان شرقی",
    "آذربایجان غربی",
    "فارس",
    "کرمان",
    "کرمانشاه",
    "سیستان و بلوچستان",
    "هرمزگان",
    "خوزستان",
    "گیلان",
    "مازندران",
    "البرز",
    "کردستان",
    "همدان",
    "زنجان",
    "چهارمحال و بختیاری"
];


const iranCities = [
    "تهران",
    "اصفهان",
    "مشهد",
    "شیراز",
    "تبریز",
    "کرج",
    "اهواز",
    "قم",
    "کرمان",
    "ارومیه",
    "رشت",
    "زاهدان",
    "همدان",
    "سنندج",
    "یزد",
    "اراک",
    "بندرعباس",
    "ساری",
    "بجنورد",
    "قزوین"
];

const countries = [
    "ایران",
    "آلمان",
    "فرانسه",
    "ایتالیا",
    "اسپانیا",
    "انگلستان",
    "ترکیه",
    "کانادا",
    "ایالات متحده",
    "ژاپن",
    "چین",
    "هند",
    "روسیه",
    "استرالیا",
    "برزیل",
    "مصر",
    "مکزیک",
    "سوئیس",
    "سوئد",
    "هلند",
    "نروژ",
    "بلژیک",
    "دانمارک",
    "فنلاند",
    "کوبا",
    "آرژانتین",
    "تایلند",
    "کره جنوبی",
    "اندونزی",
    "پرتغال"
];

const famousStreetsIran = [
    "خیابان ولیعصر",
    "خیابان انقلاب",
    "خیابان امام خمینی",
    "خیابان هفت تیر",
    "خیابان شریعتی",
    "خیابان تختی",
    "خیابان آزادی",
    "خیابان سعدی",
    "خیابان فردوسی",
    "خیابان کریم خان زند",
    "خیابان جمهوری",
    "خیابان آیت‌الله طالقانی",
    "خیابان حافظ",
    "خیابان لاله زار",
    "خیابان خیام",
    "خیابان مطهری",
    "خیابان نجات اللهی",
    "خیابان ولیعصر جنوبی",
    "خیابان جلال آل احمد",
    "خیابان سهروردی"
];


export function generateFullAddress() {

    return {
        city:faker.helpers.arrayElement(iranCities),
        street:faker.helpers.arrayElement(famousStreetsIran),
        state:faker.helpers.arrayElement(iranProvinces),
        zip:faker.location.zipCode(),
        country:faker.helpers.arrayElement(countries),
        coordinate:{
            lat:faker.location.latitude(),
            lng:faker.location.longitude()
        }
    };

}

export function generateIranianCity () {

    return {
        city:faker.location.city() + 'ایران ،',
        province:faker.location.state(),
        postalCode:'98'+ faker.string.numeric(5),
        phone:'0' + faker.string.numeric(10),
    }
}

