import { createJupiterApiClient } from '@jup-ag/api';
import { Connection, Keypair, VersionedTransaction } from '@solana/web3.js';

const jup = createJupiterApiClient({ basePath: 'https://quote-api.jup.ag/v6' });

const quote = await jup.quoteGet({
  inputMint: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v,
  outputMint: So11111111111111111111111111111111111111112,
  amount: amountIn,
  slippageBps: 50,
});

const { swapInstruction, addressLookupTableAddresses } =
  await jup.swapInstructionsPost({
    quoteResponse: quote,
    userPublicKey: wallet.publicKey.toString(),
    // programAuthority – PDA нашей программы
    programAuthority: programAuthority.toString(),
  });

// превращаем инструкции в TransactionMessage
const message = VersionedMessage.deserialize(
  Buffer.from(swapInstruction, 'base64'),
);
const tx = new VersionedTransaction(message);
// подписываем
tx.sign([wallet]);