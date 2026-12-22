/*
* File: painting-service.ts
* Author: Saryeddine Zena
* Copyright: 2026, Saryeddine Zena
* Date: 2026-12-22
* Github: https://github.com/zenasary
* Licenc: MIT
*/

import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class PaintingService {
    http = inject(HttpClient)
    url = 'http://localhost:8000/api/paintings'

    findAll() {
        return this.http.get(this.url)
    }

    create(painting: any) {
        return this.http.post(this.url, painting)
    }
}
