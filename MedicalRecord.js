export class MedicalRecord {
    #patientName;      // string
    #recordNumber;     // number
    #isActive;         // boolean
    #isDeleted = false;

    constructor(patientName, recordNumber, isActive = true) {
        this.#patientName = patientName;
        this.#recordNumber = recordNumber;
        this.#isActive = isActive;
    }

    // ---------- Геттеры ----------
    get patientName() {
        if (this.#isDeleted) return null;
        return this.#patientName;
    }
    get recordNumber() {
        if (this.#isDeleted) return null;
        return this.#recordNumber;
    }
    get isActive() {
        if (this.#isDeleted) return null;
        return this.#isActive;
    }

    // ---------- Сеттеры ----------
    set patientName(value) {
        if (this.#isDeleted) throw new Error('Экземпляр удалён');
        this.#patientName = value;
    }
    set recordNumber(value) {
        if (this.#isDeleted) throw new Error('Экземпляр удалён');
        this.#recordNumber = value;
    }
    set isActive(value) {
        if (this.#isDeleted) throw new Error('Экземпляр удалён');
        this.#isActive = value;
    }

    // ---------- Условно-приватный метод ----------
    #archive() {
        this.#isActive = false;
        console.log(`Карта "${this.#patientName}" переведена в архив (isActive = false)`);
    }

    // Публичный метод, использующий приватный
    archiveRecord() {
        if (this.#isDeleted) {
            console.log('Экземпляр удалён, архивация невозможна');
            return;
        }
        this.#archive();
    }

    // ---------- Публичные методы ----------
    show() {
        if (this.#isDeleted) {
            console.log('Экземпляр был удалён, данных нет');
            return;
        }
        console.log('--- Медицинская карта ---');
        console.log('ФИО пациента :', this.#patientName);
        console.log('Номер карты :', this.#recordNumber);
        console.log('Активна     :', this.#isActive);
    }

    delete() {
        this.#isDeleted = true;
        this.#patientName = null;
        this.#recordNumber = null;
        this.#isActive = null;
        console.log('Экземпляр медицинской карты удалён');
    }

    copy() {
        return this; // ссылка на тот же объект — copy() === original → true
    }

    static clone(source) {
        return new MedicalRecord(
            source.patientName,
            source.recordNumber,
            source.isActive
        );
    }
}