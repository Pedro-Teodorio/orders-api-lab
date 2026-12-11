import { fastify } from 'fastify'
import {
    serializerCompiler,
    validatorCompiler,
    jsonSchemaTransform,
    type ZodTypeProvider
} from 'fastify-type-provider-zod'
import { fastifySwagger } from '@fastify/swagger'
import fastifyCors, { } from '@fastify/cors'
import Scalar from '@scalar/fastify-api-reference'

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(fastifyCors, {
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true
})

app.register(fastifySwagger, {
    openapi: {
        info: {
            title: 'Orders API Lab',
            description: 'API for studing fastify',
            version: '1.0'
        }
    },
    transform: jsonSchemaTransform
})

app.register(Scalar, {
    routePrefix: '/docs'
})


app
  .listen({ port: 3000, host: '0.0.0.0' })
    .then(() => {
        console.log('🔥 Servidor HTTP em execução em http://localhost:3000')
        console.log('📚 Documentação disponível em http://localhost:3000/docs')
    })
