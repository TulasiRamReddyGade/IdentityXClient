import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fShorten',
})
export class FShortenPipe implements PipeTransform {
  transform(value: string, limit: number = 2, trail: string = '...'): string {
    return value.length > limit
      ? trail + value.substring(value.length - limit, value.length)
      : value;
  }
}
