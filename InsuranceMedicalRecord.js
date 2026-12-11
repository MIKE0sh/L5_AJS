import { MedicalRecord } from './MedicalRecord.js';

export class InsuranceMedicalRecord extends MedicalRecord {
    #insuranceCompany; // новое поле

    constructor(patientName, recordNumber, isActive, insuranceCompany) {
        super(patientName, recordNumber, isActive);
        this.#insuranceCompany = insuranceCompany;
    }

    // ---------- Геттер и сеттер нового поля ----------
    get insuranceCompany() {
        return this.#insuranceCompany;
    }
    set insuranceCompany(value) {
        this.#insuranceCompany = value;
    }

    // ---------- Переопределяем show() ----------
    show() {
        super.show(); // выведет 3 родительских поля (или сообщение об удалении)
        if (this.#insuranceCompany !== null) {
            console.log('Страховая компания:', this.#insuranceCompany);
        }
    }

    // ---------- «Удаляем» приватный метод ----------

    archiveRecord() {
        console.log(`Страховые карты не архивируются (${this.insuranceCompany})`);
    }

    // ---------- Переопределяем delete(), чтобы обнулить новое поле ----------
    delete() {
        super.delete();               // обнулит родительские поля + флаг
        this.#insuranceCompany = null;
    }

    // ---------- Переопределяем static clone() ----------
    static clone(source) {
        return new InsuranceMedicalRecord(
            source.patientName,
            source.recordNumber,
            source.isActive,
            source.insuranceCompany
        );
    }


}