import dotEnv from 'dotenv';

dotEnv.config({
    path: process.env.NODE_ENV === 'test' ? '.env.test' : '.env',
    quiet: true
});

function getEnv(varName: string, isObrigatorio = true): string | undefined {
    const envVar = process.env[varName];

    if (envVar) {
        return String(envVar);
    } else {
        if (isObrigatorio) {
            const erro = `Necessário criar variável ${varName} no arquivo .env`;
            throw new Error(erro);
        }

        return undefined;
    }
}

function getEnvString(varName: string, isObrigatorio = true): string {
    const valor = getEnv(varName, isObrigatorio);
    return valor ? valor.trim() : '';
}

function getEnvBoolean(varName: string, isObrigatorio = true): boolean {
    const valor = getEnv(varName, isObrigatorio);
    return valor ? valor.trim().toLowerCase() === 'true' : false;
}

function getEnvNumber(varName: string, isObrigatorio = true): number {
    const valor = getEnv(varName, isObrigatorio);
    return valor ? Number(valor.trim()) : 0;
}

export const variable = {
MONGO_USER: getEnvString('MONGO_USER'),
MONGO_PASSWORD: getEnvString('MONGO_PASSWORD'),
MONGO_HOST: getEnvString('MONGO_HOST'),
MONGO_PORT: getEnvNumber('MONGO_PORT'),
POSTGRES_USER: getEnvString('POSTGRES_USER'),
POSTGRES_HOST: getEnvString('POSTGRES_HOST'),
POSTGRES_DB: getEnvString('POSTGRES_DB'),
POSTGRES_PASSWORD: getEnvString('POSTGRES_PASSWORD'),
POSTGRES_PORT: getEnvNumber('POSTGRES_PORT'),
};
