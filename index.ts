import { start } from "polkadot-api/smoldot";
import { getSmProvider } from "polkadot-api/sm-provider";
import { chainSpec } from "polkadot-api/chains/polkadot";
import { createClient } from "polkadot-api";
import { dot } from "@polkadot-api/descriptors";
const ACCOUNT_ADDRESS = "15oF4uVJwmo4TdGW7VfQxNLavjCXviqxT9S1MgbjMNHr6Sp5";

// Query the blockchain for some balance
async function main() {
	// 1. Initialize a light client
	const smoldot = start();
	// 2. Light client talks with the nodes
	const chain = getSmProvider(smoldot.addChain({ chainSpec }));
	// 3. Create PAPI client
	const client = createClient(chain);
	//apis
	const api = client.getTypedApi(dot);
	const accountDetails = await api.query.Balances.Account.getValue(
		ACCOUNT_ADDRESS
	);
	//free balance
	const freeBal = accountDetails.free;
	//1DOT => 1*10^10 PLANCKS
	//balance/(10^10)
	const DOT_DECIMALS = 10;
	const freeInDOT = Number(freeBal) / Math.pow(10, DOT_DECIMALS);
	console.log(`The current free balance is ${freeInDOT}`);
}
main();