// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Campaign {
    struct Request {
        string description;
        address payable recipient;
        uint256 value;
        bool completed;
        uint256 noOfVoters;
        mapping(address => bool) voters;
    }

    mapping(address => uint256) public contributors;
    mapping(uint => Request) private requests; // private mapping for safety
    uint public numRequests;

    address public manager;
    string public title; // added title
    uint256 public minimumContribution;
    uint256 public deadline;
    uint256 public target;
    uint256 public raisedAmount;
    uint256 public noOfContributors;

    constructor(
        string memory _title,
        uint _target,
        uint _deadlineInSeconds,
        uint _minContribution,
        address _creator
    ) {
        title = _title; // store title
        target = _target;
        deadline = block.timestamp + _deadlineInSeconds;
        minimumContribution = _minContribution;
        manager = _creator;
        raisedAmount = 0;
        noOfContributors = 0;
    }

    modifier onlyManager() {
        require(msg.sender == manager, "You are not Manager");
        _;
    }

    function contribute() public payable {
        require(block.timestamp < deadline, "Deadline has passed");
        require(msg.value >= minimumContribution, "Min contribution not met");

        if (contributors[msg.sender] == 0) {
            noOfContributors++;
        }

        contributors[msg.sender] += msg.value;
        raisedAmount += msg.value;
    }

    function getContractBalance() public view returns (uint256) {
        return address(this).balance;
    }

    function refund() public {
        require(block.timestamp > deadline && raisedAmount < target, "Not eligible for refund");
        uint256 contributed = contributors[msg.sender];
        require(contributed > 0, "You have not contributed");

        contributors[msg.sender] = 0;
        payable(msg.sender).transfer(contributed);
    }

    function createRequest(
        string calldata _description,
        address payable _recipient,
        uint256 _value
    ) public onlyManager {
        Request storage newRequest = requests[numRequests];
        numRequests++;

        newRequest.description = _description;
        newRequest.recipient = _recipient;
        newRequest.value = _value;
        newRequest.completed = false;
        newRequest.noOfVoters = 0;
    }

    function voteRequest(uint256 _requestNo) public {
        require(contributors[msg.sender] > 0, "You are not a contributor");

        Request storage thisRequest = requests[_requestNo];
        require(!thisRequest.voters[msg.sender], "You already voted");

        thisRequest.voters[msg.sender] = true;
        thisRequest.noOfVoters++;
    }

    function makePayment(uint256 _requestNo) public onlyManager {
        require(raisedAmount >= target, "Target not reached");

        Request storage thisRequest = requests[_requestNo];
        require(!thisRequest.completed, "Request already completed");
        require(
            thisRequest.noOfVoters * 2 >= noOfContributors,
            "Not enough votes"
        );

        thisRequest.completed = true;
        thisRequest.recipient.transfer(thisRequest.value);
    }

    // Helper function to get request info
    function getRequest(uint _requestNo) public view returns (
        string memory description,
        address recipient,
        uint value,
        bool completed,
        uint noOfVoters
    ) {
        Request storage r = requests[_requestNo];
        return (r.description, r.recipient, r.value, r.completed, r.noOfVoters);
    }
}
