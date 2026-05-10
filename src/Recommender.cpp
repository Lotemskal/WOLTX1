#include "Recommender.h"
#include <algorithm>
#include <map>

std::vector<int> Recommender::recommend(const std::map<std::string, User>& users, const std::string& userId, int limit) {
    auto it = users.find(userId);
    if (it == users.end()) return {};

    const User& targetUser = it->second;
    std::map<int, double> productScores;

    for (auto const& [id, otherUser] : users) {
        if (id == userId) continue;

        // Calculate similarity (shared products)
        int sharedCount = 0;
        for (const auto& p : otherUser.getProducts()) {
            if (targetUser.hasProduct(p)) sharedCount++;
        }

        // Add scores for products the target user doesn't have yet
        for (const auto& p : otherUser.getProducts()) {
            if (!targetUser.hasProduct(p)) {
                productScores[p.getId()] += (double)sharedCount;
            }
        }
    }

    // Sort: by score (desc), then by ID (asc)
    std::vector<std::pair<int, double>> candidates(productScores.begin(), productScores.end());
    std::sort(candidates.begin(), candidates.end(), [](const auto& a, const auto& b) {
        if (a.second != b.second) return a.second > b.second;
        return a.first < b.first;
    });

    std::vector<int> result;
    for (size_t i = 0; i < candidates.size() && i < (size_t)limit; ++i) {
        result.push_back(candidates[i].first);
    }
    return result;
}