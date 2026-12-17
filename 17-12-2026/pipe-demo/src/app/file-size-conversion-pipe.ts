import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fileSizeConversion',
})
export class FileSizeConversionPipe implements PipeTransform {
  transform(bytes: number): string {
    const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB'];
    let i = 0;
    while (bytes >= 1024 && i < units.length - 1) {
      bytes /= 1024;
      i++;
    }
    return `${bytes.toFixed(2)} ${units[i]}`;
  }
}
