use anchor_lang::prelude::*; // импорт макросов msg! типов данных Context, Result, Signer, AccountInfo

declare_id!("Ds2Y1qus5eVBAjejChQAhuGmwPZCPHZAD3dTfsra17dY"); // Записывает в ID:PubKey test solana_prog

#[program] // Атрибут превращает модуль в в точку входа Solana BPF (загрузчик)
pub mod test_solana_prog {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!(
            "✅ Hello from my program! Sender: {:?}",
            ctx.accounts.signer.key()
        );
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    /// кто подписал транзакцию (обязательно добавьте, иначе signer не будет в контексте)
    pub signer: Signer<'info>,
}
