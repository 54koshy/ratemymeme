// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract RateMyMeme {
    struct Meme {
        string title;
        string imageUrl;
        address author;
        int256 rating; // Rating sum (like = +1, dislike = -1)
        uint256 voteCount;
        uint256 createdAt;
    }

    mapping(uint256 => Meme) public memes;
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    uint256 public memeCount;

    event MemeCreated(uint256 indexed memeId, string title, address author);
    event VoteSubmitted(uint256 indexed memeId, address voter, int256 vote);

    function createMeme(string memory title, string memory imageUrl) public {
        memeCount++;
        memes[memeCount] = Meme({
            title: title,
            imageUrl: imageUrl,
            author: msg.sender,
            rating: 0,
            voteCount: 0,
            createdAt: block.timestamp
        });
        emit MemeCreated(memeCount, title, msg.sender);
    }

    function vote(uint256 memeId, int256 voteValue) public {
        require(memeId > 0 && memeId <= memeCount, "Invalid meme ID");
        require(!hasVoted[memeId][msg.sender], "Already voted");
        require(voteValue == 1 || voteValue == -1, "Invalid vote value");

        memes[memeId].rating += voteValue;
        memes[memeId].voteCount++;
        hasVoted[memeId][msg.sender] = true;
        
        emit VoteSubmitted(memeId, msg.sender, voteValue);
    }

    function getMemeRating(uint256 memeId) public view returns (int256) {
        require(memeId > 0 && memeId <= memeCount, "Invalid meme ID");
        return memes[memeId].rating;
    }

    function getMeme(uint256 memeId) public view returns (
        string memory title,
        string memory imageUrl,
        address author,
        int256 rating,
        uint256 voteCount,
        uint256 createdAt
    ) {
        require(memeId > 0 && memeId <= memeCount, "Invalid meme ID");
        Meme memory meme = memes[memeId];
        return (
            meme.title,
            meme.imageUrl,
            meme.author,
            meme.rating,
            meme.voteCount,
            meme.createdAt
        );
    }

    function getAllMemeIds() public view returns (uint256[] memory) {
        uint256[] memory ids = new uint256[](memeCount);
        for (uint256 i = 1; i <= memeCount; i++) {
            ids[i - 1] = i;
        }
        return ids;
    }
}
