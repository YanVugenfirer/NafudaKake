// Nafuda Kake Widget JavaScript
class NafudaKakeWidget {
    constructor() {
        this.data = null;
        this.init();
    }

    async init() {
        try {
            await this.loadData();
            this.renderWidget();
        } catch (error) {
            console.error('Error initializing Nafuda Kake widget:', error);
            this.renderError();
        }
    }

    async loadData() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.data = await response.json();
        } catch (error) {
            console.error('Error loading data:', error);
            // Fallback data if JSON loading fails
            this.data = {
                title: "不動心館",
                members: [
                    { name: "Tanaka", category: "dan", rank: 5 },
                    { name: "Yamamoto", category: "dan", rank: 4 },
                    { name: "Suzuki", category: "dan", rank: 4 },
                    { name: "Watanabe", category: "dan", rank: 3 },
                    { name: "Ito", category: "dan", rank: 3 },
                    { name: "Nakamura", category: "dan", rank: 3 },
                    { name: "Kobayashi", category: "dan", rank: 3 },
                    { name: "Kato", category: "dan", rank: 2 },
                    { name: "Saito", category: "dan", rank: 2 },
                    { name: "Mori", category: "dan", rank: 2 },
                    { name: "Hayashi", category: "dan", rank: 2 },
                    { name: "Aoki", category: "dan", rank: 2 },
                    { name: "Fujita", category: "dan", rank: 1 },
                    { name: "Matsumoto", category: "dan", rank: 1 },
                    { name: "Kimura", category: "dan", rank: 1 },
                    { name: "Ishida", category: "dan", rank: 1 },
                    { name: "Ogawa", category: "dan", rank: 1 },
                    { name: "Takahashi", category: "dan", rank: 1 },
                    { name: "Sato", category: "kyu", rank: 1 },
                    { name: "Yamada", category: "kyu", rank: 1 },
                    { name: "Tanaka", category: "kyu", rank: 4 }
                ]
            };
        }
    }

    renderWidget() {
        this.renderTitle();
        this.renderMembers();
    }

    renderTitle() {
        const titleElement = document.getElementById('dojo-title');
        if (titleElement && this.data) {
            titleElement.textContent = this.data.title;
        }
    }

    renderMembers() {
        if (!this.data || !this.data.members) return;

        const danMembers = this.data.members.filter(member => member.category === 'dan');
        const kyuMembers = this.data.members.filter(member => member.category === 'kyu');

        // Calculate optimal plaque height based on longest text
        this.calculateOptimalPlaqueHeight();

        this.renderMemberGroup('dan-members', danMembers);
        this.renderMemberGroup('kyu-members', kyuMembers);
    }

    calculateOptimalPlaqueHeight() {
        // Get all text that will be displayed
        const allTexts = [];
        
        // Add grade texts
        const uniqueRanks = [...new Set(this.data.members.map(m => m.rank))];
        uniqueRanks.forEach(rank => {
            const category = this.data.members.find(m => m.rank === rank).category;
            allTexts.push(`${rank} ${category.toUpperCase()}`);
        });
        
        // Add member names
        this.data.members.forEach(member => {
            allTexts.push(member.name);
        });

        // Find the longest text
        const longestText = allTexts.reduce((a, b) => a.length > b.length ? a : b);
        
        // Calculate height based on text length and character height
        const charHeight = 20; // Approximate character height in pixels
        const padding = 40; // Top and bottom padding
        const minHeight = 80; // Minimum height
        const calculatedHeight = Math.max(minHeight, longestText.length * charHeight + padding);
        
        // Apply the calculated height to CSS
        document.documentElement.style.setProperty('--plaque-height', `${calculatedHeight}px`);
    }

    renderMemberGroup(containerId, members) {
        const container = document.getElementById(containerId);
        if (!container) return;

        // Sort members by rank (descending for Dan, ascending for Kyu)
        const sortedMembers = members.sort((a, b) => {
            if (a.category === 'dan') {
                return b.rank - a.rank; // Higher Dan ranks first
            } else {
                return a.rank - b.rank; // Lower Kyu ranks first
            }
        });

        // Group members by rank
        const groupedMembers = this.groupMembersByRank(sortedMembers);

        // Get rank keys and sort them properly for display
        const rankKeys = Object.keys(groupedMembers).sort((a, b) => {
            const aNum = parseInt(a);
            const bNum = parseInt(b);
            if (members[0].category === 'dan') {
                return bNum - aNum; // Higher Dan ranks first
            } else {
                return aNum - bNum; // Lower Kyu ranks first
            }
        });

        // Create single container for all plaques
        const membersContainer = document.createElement('div');
        membersContainer.className = 'rank-members';

        // Render all plaques in order
        rankKeys.forEach(rank => {
            const members = groupedMembers[rank];
            
            // Add grade plaque
            const gradePlate = this.createGradePlate(rank, members[0].category);
            membersContainer.appendChild(gradePlate);

            // Add member name plaques
            members.forEach(member => {
                const memberPlate = this.createMemberPlate(member);
                membersContainer.appendChild(memberPlate);
            });
        });

        container.appendChild(membersContainer);
    }

    groupMembersByRank(members) {
        return members.reduce((groups, member) => {
            const rank = member.rank;
            if (!groups[rank]) {
                groups[rank] = [];
            }
            groups[rank].push(member);
            return groups;
        }, {});
    }

    createRankGroup(rank, members) {
        const rankGroup = document.createElement('div');
        rankGroup.className = 'rank-group';
        
        const membersContainer = document.createElement('div');
        membersContainer.className = 'rank-members';

        // Create grade plaque first
        const gradePlate = this.createGradePlate(rank, members[0].category);
        membersContainer.appendChild(gradePlate);

        // Add member name plaques
        members.forEach(member => {
            const memberPlate = this.createMemberPlate(member);
            membersContainer.appendChild(memberPlate);
        });

        rankGroup.appendChild(membersContainer);
        return rankGroup;
    }

    createGradePlate(rank, category) {
        const plate = document.createElement('div');
        plate.className = `member-plate grade-plate ${category}-${rank}`;

        const gradeElement = document.createElement('div');
        gradeElement.className = 'member-name';
        gradeElement.textContent = `${rank} ${category.toUpperCase()}`;

        plate.appendChild(gradeElement);

        return plate;
    }

    createMemberPlate(member) {
        const plate = document.createElement('div');
        plate.className = `member-plate ${member.category}-${member.rank}`;

        const nameElement = document.createElement('div');
        nameElement.className = 'member-name';
        nameElement.textContent = member.name;

        plate.appendChild(nameElement);

        return plate;
    }

    renderError() {
        const titleElement = document.getElementById('dojo-title');
        if (titleElement) {
            titleElement.textContent = '不動心館';
        }

        const danContainer = document.getElementById('dan-members');
        const kyuContainer = document.getElementById('kyu-members');
        
        if (danContainer) {
            danContainer.innerHTML = '<p style="text-align: center; color: #654321;">Error loading member data</p>';
        }
        if (kyuContainer) {
            kyuContainer.innerHTML = '<p style="text-align: center; color: #654321;">Error loading member data</p>';
        }
    }
}

// Initialize the widget when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new NafudaKakeWidget();
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NafudaKakeWidget;
}
