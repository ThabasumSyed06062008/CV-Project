import os
import json
from web3 import Web3
from dotenv import load_dotenv

load_dotenv()

WEB3_PROVIDER = os.getenv('WEB3_PROVIDER', 'http://127.0.0.1:8545')
CONTRACT_ADDRESS = os.getenv('CONTRACT_ADDRESS')
DEPLOYER_PRIVATE_KEY = os.getenv('DEPLOYER_PRIVATE_KEY')

# Initialize Web3
w3 = Web3(Web3.HTTPProvider(WEB3_PROVIDER))
if not w3.isConnected():
    raise ConnectionError(f'Unable to connect to Ganache at {WEB3_PROVIDER}')

# Load contract ABI and bytecode
abi_path = os.path.abspath(os.path.join(os.path.dirname(__file__), 'abi', 'CVIntegrityRegistry.json'))
with open(abi_path, 'r') as f:
    contract_json = json.load(f)
    contract_abi = contract_json['abi']
    contract_bytecode = contract_json.get('bytecode')

# Deploy contract if address not set
if not CONTRACT_ADDRESS:
    deployer_account = w3.eth.accounts[0]
    contract = w3.eth.contract(abi=contract_abi, bytecode=contract_bytecode)
    tx = contract.constructor().buildTransaction({
        'from': deployer_account,
        'nonce': w3.eth.get_transaction_count(deployer_account),
        'gas': 3000000,
        'gasPrice': w3.toWei('1', 'gwei')
    })
    signed_tx = w3.eth.account.sign_transaction(tx, private_key=DEPLOYER_PRIVATE_KEY or w3.eth.account.privateKeyToAccount(deployer_account).privateKey)
    tx_hash = w3.eth.send_raw_transaction(signed_tx.rawTransaction)
    receipt = w3.eth.wait_for_transaction_receipt(tx_hash)
    CONTRACT_ADDRESS = receipt.contractAddress
    os.environ['CONTRACT_ADDRESS'] = CONTRACT_ADDRESS

# Contract instance
contract = w3.eth.contract(address=CONTRACT_ADDRESS, abi=contract_abi)

def register_asset(asset_id: str, asset_hash: str, asset_type: str, contributor_address: str) -> str:
    """Register an asset on‑chain and return the transaction hash (hex string)."""
    acct = w3.eth.accounts[0]
    txn = contract.functions.registerAsset(
        w3.toBytes(hexstr=asset_id),
        w3.toBytes(hexstr=asset_hash),
        asset_type,
        contributor_address
    ).buildTransaction({
        'from': acct,
        'nonce': w3.eth.get_transaction_count(acct),
        'gas': 300000,
        'gasPrice': w3.toWei('1', 'gwei')
    })
    signed = w3.eth.account.sign_transaction(txn, private_key=DEPLOYER_PRIVATE_KEY or w3.eth.account.privateKeyToAccount(acct).privateKey)
    tx_hash = w3.eth.send_raw_transaction(signed.rawTransaction)
    receipt = w3.eth.wait_for_transaction_receipt(tx_hash)
    return tx_hash.hex()

def verify_asset(asset_id: str, asset_hash: str) -> bool:
    """Return True if the on‑chain hash matches the supplied hash."""
    return contract.functions.verifyAsset(w3.toBytes(hexstr=asset_id), w3.toBytes(hexstr=asset_hash)).call()
