// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./Campaign.sol";

contract CampaignFactory {
    Campaign[] public deployedCampaigns;

    // Create a new campaign with a title
    function createCampaign(
        string memory _title,
        uint _target,
        uint _deadlineInSeconds,
        uint _minContribution
    ) public {
        Campaign newCampaign = new Campaign(
            _title,
            _target,
            _deadlineInSeconds,
            _minContribution,
            msg.sender
        );

        deployedCampaigns.push(newCampaign);
    }

    // Get all deployed campaigns
    function getDeployedCampaigns() public view returns (Campaign[] memory) {
        return deployedCampaigns;
    }

    // Get count of deployed campaigns
    function getDeployedCampaignsCount() public view returns (uint) {
        return deployedCampaigns.length;
    }
}
