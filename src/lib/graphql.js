import { GraphQLClient } from 'graphql-request';

// Укажите ПОЛНЫЙ URL вашего WordPress + /graphql
// Если локально: http://localhost/wordpress-site/graphql
// Если на хостинге: https://api.mysite.ru/graphql
const endpoint = 'http://localhost/test-site/graphql';

export const graphqlClient = new GraphQLClient(endpoint, {
    headers: {
        // Иногда полезно добавить User-Agent, чтобы WordPress не блокировал
        'User-Agent': 'My-NextJS-App',
    },
});

// Удобная функция для выполнения запросов
export async function fetchAPI(query, { variables } = {}) {
    try {
        const data = await graphqlClient.request(query, variables);
        return data;
    } catch (error) {
        console.error('Ошибка GraphQL запроса:', error);
        return null;
    }
}