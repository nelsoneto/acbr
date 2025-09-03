import Fastify, { FastifyRequest, FastifyReply } from 'fastify';
import path from 'path';
import os from 'os';
import ACBrLibCepMT from '@projetoacbr/acbrlib-cep-node';

const fastify = Fastify({ logger: true });

const acbrlibPath = path.resolve(
  __dirname,
  os.platform() === 'win32' ? 'ACBrCEP64.dll' : 'libacbrcep64.so'
);
const configPath = path.resolve(__dirname, 'acbr.ini');

const acbrlibCep = new ACBrLibCepMT(acbrlibPath, configPath, '');

// Hook que é executado quando o Fastify está pronto para receber requisições
fastify.addHook('onReady', async () => {
  try {
    acbrlibCep.inicializar();
    fastify.log.info('ACBrLibCep inicializada com sucesso.');
    acbrlibCep.configGravarValor('CEP', 'WebService', '3'); // ViaCEP
    acbrlibCep.configGravar();
    fastify.log.info('Configuração do ACBrLibCep definida para ViaCEP.');
  } catch (error) {
    fastify.log.error(error, 'Erro ao inicializar a ACBrLibCep');
    process.exit(1);
  }
});

// Hook que é executado quando o servidor está sendo finalizado
fastify.addHook('onClose', async () => {
  acbrlibCep.finalizar();
  fastify.log.info('ACBrLibCep finalizada com sucesso.');
});

fastify.get('/cep/:codigo', async (request: FastifyRequest<{ Params: { codigo: string } }>, reply: FastifyReply) => {
  const { codigo } = request.params;

  try {
    const resultado = acbrlibCep.buscarPorCep(codigo);
    reply.send(resultado);
  } catch (error: unknown) {
    const mensagem = error instanceof Error ? error.message : 'Erro desconhecido';
    reply.status(500).send({ erro: mensagem });
  }
});

fastify.listen({ port: 3000 }, (err, address) => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
});
