const supertest = require('supertest');
const app =require('./index')

describe('POST /sum',()=>{
    it('should return sum of two numbers',async()=>{
        const res=await supertest(app)
        .post('/sum')
        .send({a:5,b:10})
        .expect(200)
        expect(res.body.sum).toBe(15)
    })
    it('should return 400 if inputs are not numbers',async()=>{
        const res=await supertest(app)
        .post('/sum')
        .send({a:"5",b:12})
        .expect(400)
        expect(res.body.error).toBe("Input must be Number")
    })
})

afterAll(() => {
  app.close();  
});

