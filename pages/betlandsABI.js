betlandsABI=[
	{
		"inputs": [],
		"name": "ActiveEscrow",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "AlreadyOwned",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "AlreadyWithdrawn",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "ErrorDefault",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "Expired",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "FundingFailed",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "IndexError",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NotAuthorized",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NotMinter",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NotOptedOut",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NotRevealed",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NothingToWithdraw",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "OptedOut",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "PreviousContractApproval",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "ReentrantCall",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "active",
				"type": "bool"
			}
		],
		"name": "EarlyRefundAuthorized",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "FundsWithdrawn",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "status",
				"type": "bool"
			}
		],
		"name": "LandApproved",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "buyer",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "seller",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "price",
				"type": "uint256"
			}
		],
		"name": "LandClaimed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "LandReclaimed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			}
		],
		"name": "LandTransferred",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "LandUnified",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "MinterCreditWithdrawn",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipChanged",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "uint16",
				"name": "x",
				"type": "uint16"
			},
			{
				"indexed": false,
				"internalType": "uint16",
				"name": "y",
				"type": "uint16"
			},
			{
				"indexed": false,
				"internalType": "uint8",
				"name": "size",
				"type": "uint8"
			}
		],
		"name": "PlotRevealed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "uint8",
				"name": "carrierIndex",
				"type": "uint8"
			}
		],
		"name": "PlotSubdivided",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "Refunded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint8",
				"name": "fundRound",
				"type": "uint8"
			}
		],
		"name": "RoundAdvanced",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "refundDeadline",
				"type": "uint256"
			}
		],
		"name": "TimelockExtended",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "refundDeadline",
				"type": "uint256"
			}
		],
		"name": "TimelockReleased",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "advanceRound",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "recipient",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "active",
				"type": "bool"
			}
		],
		"name": "approveLand",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "recipient",
				"type": "address"
			}
		],
		"name": "assignLand",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "active",
				"type": "bool"
			}
		],
		"name": "authorizeEarlyRefund",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32[]",
				"name": "plotHashes",
				"type": "bytes32[]"
			},
			{
				"internalType": "address",
				"name": "recipient",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "active",
				"type": "bool"
			}
		],
		"name": "bulkApprove",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"internalType": "bool",
				"name": "optIn",
				"type": "bool"
			}
		],
		"name": "claimLand",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "extendTimelock",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"internalType": "uint256[]",
				"name": "indices",
				"type": "uint256[]"
			},
			{
				"internalType": "bytes32[]",
				"name": "expectedHashes",
				"type": "bytes32[]"
			},
			{
				"internalType": "bool",
				"name": "release",
				"type": "bool"
			}
		],
		"name": "reclaimLand",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "refund",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "releaseTimelock",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"components": [
					{
						"internalType": "uint16",
						"name": "x",
						"type": "uint16"
					},
					{
						"internalType": "uint16",
						"name": "y",
						"type": "uint16"
					},
					{
						"internalType": "uint8",
						"name": "size",
						"type": "uint8"
					},
					{
						"internalType": "uint8[]",
						"name": "status",
						"type": "uint8[]"
					},
					{
						"internalType": "uint128",
						"name": "weight",
						"type": "uint128"
					}
				],
				"internalType": "struct BET.ParentProof",
				"name": "parent",
				"type": "tuple"
			},
			{
				"internalType": "bytes32[]",
				"name": "proof",
				"type": "bytes32[]"
			}
		],
		"name": "revealParent",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"components": [
					{
						"internalType": "uint16",
						"name": "x",
						"type": "uint16"
					},
					{
						"internalType": "uint16",
						"name": "y",
						"type": "uint16"
					},
					{
						"internalType": "uint8",
						"name": "size",
						"type": "uint8"
					},
					{
						"internalType": "uint8[]",
						"name": "status",
						"type": "uint8[]"
					},
					{
						"internalType": "uint128",
						"name": "weight",
						"type": "uint128"
					}
				],
				"internalType": "struct BET.ParentProof[]",
				"name": "parents",
				"type": "tuple[]"
			},
			{
				"internalType": "bytes32[][]",
				"name": "proofs",
				"type": "bytes32[][]"
			}
		],
		"name": "revealParents",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"components": [
					{
						"internalType": "uint16",
						"name": "x",
						"type": "uint16"
					},
					{
						"internalType": "uint16",
						"name": "y",
						"type": "uint16"
					},
					{
						"internalType": "uint8",
						"name": "biome",
						"type": "uint8"
					},
					{
						"internalType": "uint8",
						"name": "tier",
						"type": "uint8"
					},
					{
						"internalType": "uint8",
						"name": "abundance",
						"type": "uint8"
					},
					{
						"internalType": "uint8[]",
						"name": "zoning",
						"type": "uint8[]"
					},
					{
						"internalType": "uint8[]",
						"name": "resourceTiers",
						"type": "uint8[]"
					},
					{
						"internalType": "bytes8[]",
						"name": "resourceTypes",
						"type": "bytes8[]"
					},
					{
						"internalType": "uint8[]",
						"name": "status",
						"type": "uint8[]"
					},
					{
						"internalType": "uint128",
						"name": "weight",
						"type": "uint128"
					}
				],
				"internalType": "struct BET.SquareData",
				"name": "square",
				"type": "tuple"
			},
			{
				"internalType": "bytes32[]",
				"name": "proof",
				"type": "bytes32[]"
			}
		],
		"name": "revealSquare",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"components": [
					{
						"internalType": "uint16",
						"name": "x",
						"type": "uint16"
					},
					{
						"internalType": "uint16",
						"name": "y",
						"type": "uint16"
					},
					{
						"internalType": "uint8",
						"name": "biome",
						"type": "uint8"
					},
					{
						"internalType": "uint8",
						"name": "tier",
						"type": "uint8"
					},
					{
						"internalType": "uint8",
						"name": "abundance",
						"type": "uint8"
					},
					{
						"internalType": "uint8[]",
						"name": "zoning",
						"type": "uint8[]"
					},
					{
						"internalType": "uint8[]",
						"name": "resourceTiers",
						"type": "uint8[]"
					},
					{
						"internalType": "bytes8[]",
						"name": "resourceTypes",
						"type": "bytes8[]"
					},
					{
						"internalType": "uint8[]",
						"name": "status",
						"type": "uint8[]"
					},
					{
						"internalType": "uint128",
						"name": "weight",
						"type": "uint128"
					}
				],
				"internalType": "struct BET.SquareData[]",
				"name": "squares",
				"type": "tuple[]"
			},
			{
				"internalType": "bytes32[][]",
				"name": "proofs",
				"type": "bytes32[][]"
			}
		],
		"name": "revealSquares",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newAssigner",
				"type": "address"
			}
		],
		"name": "setAssigner",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newDataAssigner",
				"type": "address"
			}
		],
		"name": "setDataAssigner",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newMinter",
				"type": "address"
			}
		],
		"name": "setMinter",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"internalType": "bytes8[]",
				"name": "data",
				"type": "bytes8[]"
			}
		],
		"name": "setPlotData",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"internalType": "uint8",
				"name": "carrierIndex",
				"type": "uint8"
			},
			{
				"internalType": "uint8[]",
				"name": "forSale",
				"type": "uint8[]"
			}
		],
		"name": "subdivide",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "recipient",
				"type": "address"
			}
		],
		"name": "transferLand",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "recipient",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "destination",
				"type": "address"
			}
		],
		"name": "transferLandFrom",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32[9]",
				"name": "childHashes",
				"type": "bytes32[9]"
			}
		],
		"name": "unify",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "withdrawFunds",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "withdrawMinterCredit",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotsRoot_",
				"type": "bytes32"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "activeApproved",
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
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "activeRefundBalance",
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
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "approved",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "assigner",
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
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "claimedHashes",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "claimRound",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "dataAssigner",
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
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "earlyRefundAuthorized",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "everOwner",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "everOwners",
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
		"inputs": [],
		"name": "fundRound",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "fundsWithdrawn",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint8",
				"name": "x",
				"type": "uint8"
			},
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "getLength",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "len",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			}
		],
		"name": "getParentData",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint16",
						"name": "x",
						"type": "uint16"
					},
					{
						"internalType": "uint16",
						"name": "y",
						"type": "uint16"
					},
					{
						"internalType": "uint8",
						"name": "size",
						"type": "uint8"
					},
					{
						"internalType": "uint8[]",
						"name": "status",
						"type": "uint8[]"
					},
					{
						"internalType": "uint128",
						"name": "weight",
						"type": "uint128"
					}
				],
				"internalType": "struct BET.ParentProof",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			}
		],
		"name": "getPlotData",
		"outputs": [
			{
				"components": [
					{
						"internalType": "address",
						"name": "owner",
						"type": "address"
					},
					{
						"internalType": "uint16",
						"name": "x",
						"type": "uint16"
					},
					{
						"internalType": "uint16",
						"name": "y",
						"type": "uint16"
					},
					{
						"internalType": "uint8",
						"name": "size",
						"type": "uint8"
					},
					{
						"internalType": "bytes8[]",
						"name": "data",
						"type": "bytes8[]"
					},
					{
						"internalType": "uint8[]",
						"name": "status",
						"type": "uint8[]"
					},
					{
						"internalType": "uint128",
						"name": "weight",
						"type": "uint128"
					}
				],
				"internalType": "struct BET.Plot",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			}
		],
		"name": "getSquareData",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint16",
						"name": "x",
						"type": "uint16"
					},
					{
						"internalType": "uint16",
						"name": "y",
						"type": "uint16"
					},
					{
						"internalType": "uint8",
						"name": "biome",
						"type": "uint8"
					},
					{
						"internalType": "uint8",
						"name": "tier",
						"type": "uint8"
					},
					{
						"internalType": "uint8",
						"name": "abundance",
						"type": "uint8"
					},
					{
						"internalType": "uint8[]",
						"name": "zoning",
						"type": "uint8[]"
					},
					{
						"internalType": "uint8[]",
						"name": "resourceTiers",
						"type": "uint8[]"
					},
					{
						"internalType": "bytes8[]",
						"name": "resourceTypes",
						"type": "bytes8[]"
					},
					{
						"internalType": "uint8[]",
						"name": "status",
						"type": "uint8[]"
					},
					{
						"internalType": "uint128",
						"name": "weight",
						"type": "uint128"
					}
				],
				"internalType": "struct BET.SquareData",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "hasApprovedContract",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "hashRecorded",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "isEscrowed",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "MAP_SIZE",
		"outputs": [
			{
				"internalType": "uint16",
				"name": "",
				"type": "uint16"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "minter",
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
		"inputs": [],
		"name": "minterCredit",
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
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "optOut",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "ownedHashes",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "ownedHashIndex",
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
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "pendingApproval",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "plots",
		"outputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "uint16",
				"name": "x",
				"type": "uint16"
			},
			{
				"internalType": "uint16",
				"name": "y",
				"type": "uint16"
			},
			{
				"internalType": "uint8",
				"name": "size",
				"type": "uint8"
			},
			{
				"internalType": "uint128",
				"name": "weight",
				"type": "uint128"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "plotsRoot",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "presaleCap",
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
				"internalType": "bytes32",
				"name": "plotHash",
				"type": "bytes32"
			}
		],
		"name": "priceOf",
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
		"inputs": [],
		"name": "refundableLiability",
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
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "refundBalance",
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
		"inputs": [],
		"name": "refundDeadline",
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
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "revealed",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "ROUND_DISCOUNT_BPS",
		"outputs": [
			{
				"internalType": "uint16",
				"name": "",
				"type": "uint16"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "timelockExtended",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "TOTAL_ROUNDS",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "TOTAL_WEIGHT",
		"outputs": [
			{
				"internalType": "uint128",
				"name": "",
				"type": "uint128"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalRaised",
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
		"inputs": [],
		"name": "WITHDRAW_THRESHOLD",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]