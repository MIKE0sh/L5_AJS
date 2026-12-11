import { InsuranceMedicalRecord } from './InsuranceMedicalRecord.js';

// Массив из 2 экземпляров с разными значениями
const records = [
    new InsuranceMedicalRecord('Иванов Иван Иванович', 1001, true,  'Ингосстрах'),
    new InsuranceMedicalRecord('Петрова Анна Сергеевна', 1002, false, 'Росгосстрах'),
];

records.forEach((rec, i) => {
    console.log(`\n=== Экземпляр ${i + 1} ===`);
    rec.show();
});

// ---- Демонстрация остальных методов ----
console.log('\n=== clone ===');
const cloned = InsuranceMedicalRecord.clone(records[0]);
console.log('cloned === records[0]:', cloned === records[0]); // false
cloned.show();

console.log('\n=== copy ===');
const copied = records[0].copy();
console.log('copied === records[0]:', copied === records[0]); // true

console.log('\n=== archiveRecord (приватный метод «удалён») ===');
records[0].archiveRecord(); // "Страховые карты не архивируются"
records[0].show();

console.log('\n=== delete ===');
records[0].delete();
records[0].show(); // "Экземпляр был удалён, данных нет"