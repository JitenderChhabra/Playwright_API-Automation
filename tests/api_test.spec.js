import{test, expect} from '@playwright/test'

test('API GET Request', async({request}) => {

    const response = await request.get('https://reqres.in/api/users/2');

    expect(response.status()).toBe(200);
    await expect(response).toBeOK; //Will check status code in between 200-209

    const text = await response.text();

    expect(text).toContain('fuchsia');

    console.log(await response.json());

})

test('POST Request', async({request}) => {

    const response = await request.post('https://reqres.in/api/users', {
        headers:{
            'x-api-key': 'reqres-free-v1',
            'Content-Type': 'application/json'
        },
        data: {
            "name": "Jitender",
            "job": "leader"
        }        
    });

    expect(response.status()).toBe(201);
    const text = await response.text();

    expect(text).toContain('Jitender');
    console.log(await response.json());

})

test('PUT Request Demo', async ({request}) => {
    const response = await request.put('https://reqres.in/api/users/2', {
        headers:{
            'x-api-key': 'reqres-free-v1',
            'Content-Type': 'application/json'
        },
        data: {
            "name": "Chhabra",
            "job": "player"
        }        
    });

    expect(response.status()).toBe(200);
    const text = await response.text();

    expect(text).toContain('Chhabra');
    console.log(await response.json());
})


test('DELETE Request', async({request}) => {

    const response = await request.delete('https://reqres.in/api/users/2', {
        headers:{
            'x-api-key': 'reqres-free-v1',
            'Content-Type': 'application/json'
        }
    });

    expect(response.status()).toBe(204);

})