import { Module } from '@nestjs/common';
import { AiProvider } from './ai-provider';
import { OpenRouterProvider } from './providers/openrouter.provider';
import { ConfigService } from '@nestjs/config';
import { AiConfigurationException } from '../common/exceptions/ai/ai-configuration.exception';

/** The allowed values of AI_PROVIDER = openrouter | gemini, should set in the env, to allow select the provider and scale the application */
const PROVIDERS = new Map<string, new (config: ConfigService) => AiProvider>([
  ['openrouter', OpenRouterProvider],
]);

function createAiProvider(config: ConfigService): AiProvider {
  const name = config.get<string>('AI_PROVIDER', 'openrouter');
  const Provider = PROVIDERS.get(name);
  if (!Provider) {
    throw new AiConfigurationException();
  }

  return new Provider(config);
}

@Module({
  providers: [
    {
      provide: AiProvider,
      inject: [ConfigService],
      useFactory: createAiProvider,
    },
  ],
  exports: [AiProvider],
})
export class AiModule {}
