// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract TaskRewardToken is ERC20, Ownable {
    mapping(address => uint256) public completedTasks;

    event ContributionRecorded(address indexed contributor, uint256 totalTasks, uint256 rewardMinted);

    constructor(address initialOwner) ERC20("TaskSphere Reward", "TSR") Ownable(initialOwner) {}

    function recordContribution(address contributor, uint256 tasksDoneThisWeek) external onlyOwner {
        require(contributor != address(0), "invalid contributor");

        completedTasks[contributor] += tasksDoneThisWeek;
        uint256 reward = tasksDoneThisWeek * (10 ** decimals());

        _mint(contributor, reward);

        emit ContributionRecorded(contributor, completedTasks[contributor], reward);
    }
}
