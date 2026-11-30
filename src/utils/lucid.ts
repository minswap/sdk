import { Blockfrost, Lucid } from "@spacebudz/lucid";

import { NetworkId } from "../types/network";

/**
 * Initialize Lucid Instance for Backend Environment
 * @param network Network you're working on
 * @param projectId Blockfrost API KEY
 * @param blockfrostUrl Blockfrost URL
 * @param address Your own address
 * @returns
 */
export function getBackendBlockfrostLucidInstance(
  networkId: NetworkId,
  projectId: string,
  blockfrostUrl: string,
  address: string,
): Lucid {
  const provider = new Blockfrost(blockfrostUrl, projectId);
  const lucid = new Lucid({
    provider: provider,
    network: networkId === NetworkId.MAINNET ? "Mainnet" : "Preprod",
  });
  lucid.selectReadOnlyWallet({
    address: address,
  });
  return lucid;
}
