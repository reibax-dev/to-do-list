
import { v4 as uuid } from 'uuid' ;

export class Tarea {

/**
 * @uuid {String} Genera un identificador único para cada tarea
 * @param {String} description - Texto que describe la tarea
 */
    constructor ( description ) {
        this.id             = uuid();
        this.description    = description;
        this.done           = false;
        this.createAt       = new Date()
    }
}