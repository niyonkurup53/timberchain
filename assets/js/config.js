window.TIMBERCHAIN_CONFIG = {
  "chainId": 31337,
  "chainName": "Hardhat Local",
  "rpcUrl": "http://127.0.0.1:8545",
  "contractAddress": "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  "contractAbi": [
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "batchId",
          "type": "bytes32"
        },
        {
          "indexed": false,
          "internalType": "bytes32",
          "name": "recordHash",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "registeredBy",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint64",
          "name": "timestamp",
          "type": "uint64"
        }
      ],
      "name": "BatchRegistered",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "batchId",
          "type": "bytes32"
        },
        {
          "indexed": false,
          "internalType": "bytes32",
          "name": "eventHash",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "recordedBy",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint64",
          "name": "timestamp",
          "type": "uint64"
        }
      ],
      "name": "SupplyEventRecorded",
      "type": "event"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "batchCode",
          "type": "string"
        }
      ],
      "name": "getBatch",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "recordHash",
          "type": "bytes32"
        },
        {
          "internalType": "uint64",
          "name": "registeredAt",
          "type": "uint64"
        },
        {
          "internalType": "bool",
          "name": "exists",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "batchCode",
          "type": "string"
        }
      ],
      "name": "getEventCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "batchCode",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "index",
          "type": "uint256"
        }
      ],
      "name": "getSupplyEvent",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "eventHash",
          "type": "bytes32"
        },
        {
          "internalType": "uint64",
          "name": "recordedAt",
          "type": "uint64"
        },
        {
          "internalType": "address",
          "name": "recordedBy",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "owner",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "batchCode",
          "type": "string"
        },
        {
          "internalType": "bytes32",
          "name": "eventHash",
          "type": "bytes32"
        }
      ],
      "name": "recordSupplyEvent",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "batchCode",
          "type": "string"
        },
        {
          "internalType": "bytes32",
          "name": "recordHash",
          "type": "bytes32"
        }
      ],
      "name": "registerBatch",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ]
};
