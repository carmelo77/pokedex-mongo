import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';

import { HttpAdapter } from "../interfaces/http-adapter.interface";

@Injectable()
export class AxiosAdapter implements HttpAdapter {

    private readonly axios: AxiosInstance = axios;

    async get<T>( url: string ): Promise<T> {
        const { data } = await this.axios.get<T>( url );
        return data;
    }

    async post<T>( url: string ): Promise<T> {
        const { data } = await this.axios.post<T>( url );
        return data;
    }

    async put<T>( url: string ): Promise<T> {
        const { data } = await this.axios.put<T>( url );
        return data;
    }

    async delete<T>( url: string ): Promise<T> {
        const { data } = await this.axios.delete<T>( url );
        return data;
    }
}