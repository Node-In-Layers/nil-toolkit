#!/usr/bin/env tsx

import esMain from 'es-main'
import { ArgumentParser } from 'argparse'
import repl from 'repl'
import chalk from 'chalk'
import merge from 'lodash/merge.js'
import { queryBuilder } from 'functional-models'
import { createClient } from '../src/client/entries.js'
import { create as createConfig } from '../src/config.js'
const _parseArguments = () => {
  const parser = new ArgumentParser({
    description: 'Starts a shell into the environment.',
  })
  parser.add_argument('environment', {
    help: 'The environment for the service.',
  })
  return parser.parse_args()
}

const help = objects => () => {
  console.info(chalk.white.bold(`You have access to the following objects:`))
  console.info(chalk.white.bold(`[${Object.keys(objects).join(', ')}]`))
  console.info()
  console.info(
    chalk.white.bold('You can also write "help()" to see this again.')
  )
}

const _loadConfig = async (environment: string) => {
  const filePath = `../config.${environment}.mts`
  const config = await (await import(filePath)).default()
  return createConfig(config)
}

const main = async () => {
  const args = _parseArguments()
  const config = await _loadConfig(args.environment)
  const client = await createClient(config)

  const context = repl.start().context
  const objects = { config, client, features: client, queryBuilder }
  merge(context, objects)
  console.info(chalk.blue.bold(`Welcome to the shell.`))
  console.info(chalk.blue.bold(`--------------------------------`))
  const helpFunc = help(objects)
  helpFunc()
  context.help = helpFunc
}

if (esMain(import.meta)) {
  main()
}
