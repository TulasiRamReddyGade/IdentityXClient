import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'defaultvalue',
})
export class DefaultvaluePipe implements PipeTransform {
  transform(value: string, defaultvalue: string = 'Loading....'): unknown {
    return value.length === 0 ? defaultvalue : value;
  }
}
