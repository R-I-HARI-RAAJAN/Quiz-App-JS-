const GITHUB_USERNAME = 'HARI RAAJAN R.I'; // <<< REPLACE THIS

// --- 1. Fetch Public Repositories ---
async function fetchRepos() {
    const reposContainer = document.getElementById('repos-container');
    const loadingIndicator = document.getElementById('repos-loading');
    
    try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
        
        if (!response.ok) {
            throw new Error(`GitHub API Error: ${response.statusText}`);
        }

        const repos = await response.json();
        
        // Clear loading message
        if (loadingIndicator) {
            loadingIndicator.remove();
        }

        repos.forEach(repo => {
            const repoCard = document.createElement('div');
            repoCard.className = 'repo-card';
            
            repoCard.innerHTML = `
                <h3><a href="${repo.html_url}" target="_blank">${repo.name}</a></h3>
                <p>${repo.description || 'No description provided.'}</p>
                <p><strong>Language:</strong> ${repo.language || 'N/A'}</p>
                <p><strong>Stars:</strong> ${repo.stargazers_count}</p>
                <p><strong>Last Updated:</strong> ${new Date(repo.updated_at).toLocaleDateString()}</p>
            `;
            reposContainer.appendChild(repoCard);
        });

    } catch (error) {
        console.error('Error fetching repositories:', error);
        if (loadingIndicator) {
            loadingIndicator.textContent = `Failed to load repositories. Error: ${error.message}. Check console for details.`;
        }
    }
}

// --- 2. Fetch Latest Commit for a Specific Repo ---
async function fetchLatestCommit(repoName) {
    const commitContainer = document.getElementById('commit-container');
    const loadingIndicator = document.getElementById('commit-loading');

    // Update the section title
    const sectionTitle = document.querySelector('#latest-commit-section h2');
    sectionTitle.textContent = `Latest Commit for ${repoName}`;
    
    try {
        // Fetch commits for the main branch (or 'master', depending on the repo)
        const response = await fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${repoName}/commits/main`);
        
        if (!response.ok) {
             // Fallback to 'master' if 'main' fails
            const fallbackResponse = await fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${repoName}/commits/master`);
             if (!fallbackResponse.ok) {
                throw new Error(`GitHub API Error: ${fallbackResponse.statusText}`);
             }
            
            const commit = await fallbackResponse.json();
             // Render the commit data
            renderCommit(commit, loadingIndicator, commitContainer);
            return;
        }

        const commit = await response.json();
        renderCommit(commit, loadingIndicator, commitContainer);

    } catch (error) {
        console.error('Error fetching latest commit:', error);
        if (loadingIndicator) {
            loadingIndicator.textContent = `Failed to load commit data for ${repoName}. Error: ${error.message}.`;
        }
    }
}

function renderCommit(commit, loadingIndicator, container) {
     // Clear loading message
    if (loadingIndicator) {
        loadingIndicator.remove();
    }
    
    const commitData = commit.commit;
    
    container.innerHTML = `
        <p>
            <strong>Message:</strong> ${commitData.message}<br>
            <strong>Committer:</strong> ${commitData.committer.name}<br>
            <strong>Date:</strong> ${new Date(commitData.committer.date).toLocaleString()}<br>
            <strong>SHA:</strong> <a href="${commit.html_url}" target="_blank">${commit.sha.substring(0, 7)}...</a>
        </p>
    `;
}

// --- Run on page load ---
document.addEventListener('DOMContentLoaded', () => {
    fetchRepos();
    // Choose one of your repos to show the latest commit
    fetchLatestCommit('gh repo clone R-I-HARI-RAAJAN/CSS-Art-Gallery-JS-'); // <<< REPLACE with a specific repo name of yours
});