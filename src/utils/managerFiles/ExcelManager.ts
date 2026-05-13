import * as path from 'path';
import * as Excel from 'exceljs';

/*
Author: Cristian Pinzón - TCS
*/

const FILE_PATH = path.resolve(__dirname, '../../../tests/data/DataFile.xlsx');

export default class ExcelManager {
    private readonly workbook: Excel.Workbook;
    private readonly sheetName: string;
    private testCase!: string;

    constructor(sheetName: string) {
        this.workbook = new Excel.Workbook();
        this.sheetName = sheetName;
    }

    setCase(testCase: string) {
        this.testCase = testCase;
    }

    async getData(key: string): Promise<any> {
        await this.workbook.xlsx.readFile(FILE_PATH);
        const worksheet = this.workbook.getWorksheet(this.sheetName);
        let dataValue: any = null;

        if (!worksheet) {
            throw new Error(`Hoja '${this.sheetName}' no encontrada en el archivo.`);
        }

        const caseRowIndex = this.findRowIndex(worksheet, 1, this.testCase);

        if (caseRowIndex === -1) {
            throw new Error(`No se encontró el caso de prueba '${this.testCase}' en el archivo.`);
        }

        if (caseRowIndex === 1) {
            throw new Error(`La fila 1 no puede ser usada como caso de prueba ya que corresponde a las llaves.`);
        }

        const keyColumnIndex = this.findColumnIndex(worksheet, 1, key);

        if (keyColumnIndex === -1) {
            throw new Error(`No se encontró la llave '${key}' en el archivo.`);
        }

        const cell = worksheet.getCell(caseRowIndex, keyColumnIndex);
        dataValue = cell.value;

        if (dataValue === undefined || dataValue === null) {
            console.log(`No se encontró valor en la llave '${key}' retorna vacío ''`);
            return '';
        }

        console.log(`Interacción efectuada con '${key}': '${dataValue}'`);
        return String(dataValue);
    }

    private findColumnIndex(worksheet: Excel.Worksheet, row: number, value: string): number {
        let columnIndex = -1;
        worksheet.getRow(row).eachCell((cell, index) => {
            if (typeof cell.value !== "object" && String(cell.value) === value) {
                columnIndex = index;
                return false;
            }
        });

        return columnIndex;
    }

    private findRowIndex(worksheet: Excel.Worksheet, column: number, value: string): number {
        let rowIndex = -1;
        worksheet.getColumn(column).eachCell((cell, index) => {
            if (typeof cell.value !== "object" && String(cell.value) === value) {
                rowIndex = index;
                return false;
            }
        });

        return rowIndex;
    }
}
