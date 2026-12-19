import os, json, sys
from solcx import compile_source, install_solc

# Ensure a recent solc version is installed
install_solc('0.8.0')

contract_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'contracts', 'CVIntegrityRegistry.sol'))
with open(contract_path, 'r') as f:
    source = f.read()

compiled = compile_source(source, output_values=['abi', 'bin'])
contract_id, contract_interface = compiled.popitem()
abi = contract_interface['abi']
bytecode = contract_interface['bin']

output_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend', 'abi'))
os.makedirs(output_dir, exist_ok=True)
output_path = os.path.join(output_dir, 'CVIntegrityRegistry.json')
with open(output_path, 'w') as f:
    json.dump({'abi': abi, 'bytecode': bytecode}, f, indent=2)
print(f'Compiled contract saved to {output_path}')
