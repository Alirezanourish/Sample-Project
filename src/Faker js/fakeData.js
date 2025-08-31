import { faker } from "@faker-js/faker";

// تولید کد ملی ایران (۱۰ رقمی معتبر)
function generateIranianNationalCode() {
    let code = "";
    for (let i = 0; i < 9; i++) {
        code += faker.number.int({ min: 0, max: 9 });
    }
    let sum = 0;
    for (let i = 0; i < 9; i++) {
        sum += parseInt(code.charAt(i)) * (10 - i);
    }
    let remainder = sum % 11;
    let controlDigit = remainder < 2 ? remainder : 11 - remainder;
    return code + controlDigit;
}

// فرمت تاریخ YYYY-MM-DD
function formatDate(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

// تولید شماره موبایل ایران
function generatePhoneNumber() {
    return "09" + faker.string.numeric(9);
}

// تولید شماره ثابت ایران
function generateLandLine() {
    const cityCodes = ["021", "026", "031", "041", "051", "061", "071", "081"];
    const code = faker.helpers.arrayElement(cityCodes);
    return code + faker.string.numeric(8);
}

// تولید دیتا
export function generateFakePerson() {
    // جنسیت
    const gender = faker.helpers.arrayElement(["MALE", "FEMALE", "UNDEFINED"]);

    // سن و تولد
    const age = faker.number.int({ min: 18, max: 90 });
    const birthYear = new Date().getFullYear() - age;
    const birthDate = faker.date.between({ from: new Date(birthYear, 0, 1), to: new Date(birthYear, 11, 31) });

    // وضعیت حیات
    const lifeStatus = faker.helpers.arrayElement(["alive", "deceased", "unknown"]);

    // مرگ فقط اگر فرد فوت کرده باشد
    let deathDate = null;
    let deathCity = "";
    let deathAddress = "";
    if (lifeStatus === "deceased") {
        deathDate = faker.date.between({ from: birthDate, to: new Date() });
        deathDate = formatDate(deathDate);
        deathCity = faker.location.city();
        deathAddress = faker.location.streetAddress();
    }

    return {
        firstName: faker.person.firstName(gender === "MALE" ? "male" : "female"),
        lastName: faker.person.lastName(gender === "MALE" ? "male" : "female"),
        birthDay: formatDate(birthDate),
        profile: faker.image.avatar(),
        gender,
        age,
        maritalStatuses: faker.helpers.arrayElement(["MARRIED", "NOT_MARRIED", "DIVORCEE", "SPOUSE_DEATH"]),
        nickname: faker.internet.username(),
        nationalCode: generateIranianNationalCode(),
        birthCertificateNumber: faker.string.numeric(10),
        description: faker.lorem.sentence(),
        level: faker.number.int({ min: 1, max: 4 }),
        previousFullName: faker.person.fullName(gender === "MALE" ? "male" : "female"),
        lifeStatus: lifeStatus,
        deathDate: deathDate || "",
        deathCity: deathCity,
        deathAddress: deathAddress,
        fileNumber: faker.string.numeric(8),
        personSect: faker.helpers.arrayElement(["شیعه", "سنی", "مسیحی", "یهودی"]),
        placeOfBirth: faker.location.city(),
        residence: faker.location.city(),
        phoneNumber: generatePhoneNumber(),
        landLine: generateLandLine(),
        email: faker.internet.email(),
        // city: faker.location.city(),
        // فیلدهای وابسته به دیتای خارجی
        User: null,
        subtopic: null,
        features: [],
    };
}
