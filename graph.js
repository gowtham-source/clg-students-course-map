// Knowledge Graph Visualization
class KnowledgeGraph {
    constructor() {
        this.svg = null;
        this.simulation = null;
        this.nodes = [];
        this.links = [];
        this.selectedNode = null;
        this.currentFilter = 'all';
        
        this.width = 0;
        this.height = 0;
        
        this.init();
    }
    
    init() {
        this.setupSVG();
        this.processData();
        this.createSimulation();
        this.render();
        this.setupEventListeners();
        this.setupFilters();
    }
    
    setupSVG() {
        const container = document.querySelector('.graph-container');
        this.width = container.clientWidth;
        this.height = container.clientHeight;
        
        this.svg = d3.select('#knowledge-graph')
            .attr('width', this.width)
            .attr('height', this.height);
        
        // Add zoom behavior
        const zoom = d3.zoom()
            .scaleExtent([0.3, 3])
            .on('zoom', (event) => {
                this.mainGroup.attr('transform', event.transform);
            });
        
        this.svg.call(zoom);
        
        // Create main group for zoom/pan
        this.mainGroup = this.svg.append('g').attr('class', 'main-group');
        
        // Add arrow marker definition
        const defs = this.svg.append('defs');
        
        // Create gradient definitions for links
        const gradient = defs.append('linearGradient')
            .attr('id', 'link-gradient')
            .attr('gradientUnits', 'userSpaceOnUse');
        
        gradient.append('stop')
            .attr('offset', '0%')
            .attr('stop-color', '#6366f1');
        
        gradient.append('stop')
            .attr('offset', '100%')
            .attr('stop-color', '#ec4899');
        
        // Arrow marker
        defs.append('marker')
            .attr('id', 'arrowhead')
            .attr('viewBox', '-0 -5 10 10')
            .attr('refX', 25)
            .attr('refY', 0)
            .attr('orient', 'auto')
            .attr('markerWidth', 8)
            .attr('markerHeight', 8)
            .append('path')
            .attr('d', 'M 0,-5 L 10,0 L 0,5')
            .attr('fill', '#666')
            .attr('class', 'link-arrow');
        
        // Glow filter
        const filter = defs.append('filter')
            .attr('id', 'glow')
            .attr('x', '-50%')
            .attr('y', '-50%')
            .attr('width', '200%')
            .attr('height', '200%');
        
        filter.append('feGaussianBlur')
            .attr('stdDeviation', '3')
            .attr('result', 'coloredBlur');
        
        const feMerge = filter.append('feMerge');
        feMerge.append('feMergeNode').attr('in', 'coloredBlur');
        feMerge.append('feMergeNode').attr('in', 'SourceGraphic');
    }
    
    processData() {
        const { courses, dependencies } = window.courseData;
        
        // Create nodes from courses
        this.nodes = courses.map(course => ({
            ...course,
            x: this.width / 2 + (Math.random() - 0.5) * 200,
            y: this.height / 2 + (Math.random() - 0.5) * 200
        }));
        
        // Create links from dependencies
        this.links = dependencies.map(dep => ({
            source: dep.source,
            target: dep.target,
            skillTransfer: dep.skillTransfer
        }));
    }
    
    createSimulation() {
        const { courses } = window.courseData;
        
        // Group nodes by semester for better layout
        const semesterGroups = {};
        courses.forEach(course => {
            if (!semesterGroups[course.semester]) {
                semesterGroups[course.semester] = [];
            }
            semesterGroups[course.semester].push(course.id);
        });
        
        this.simulation = d3.forceSimulation(this.nodes)
            .force('link', d3.forceLink(this.links)
                .id(d => d.id)
                .distance(150)
                .strength(0.5))
            .force('charge', d3.forceManyBody()
                .strength(-400)
                .distanceMax(400))
            .force('center', d3.forceCenter(this.width / 2, this.height / 2))
            .force('collision', d3.forceCollide().radius(60))
            .force('x', d3.forceX().x(d => {
                // Position nodes horizontally based on semester
                const semesterPositions = { 3: 0.2, 4: 0.4, 5: 0.6, 6: 0.8 };
                return this.width * (semesterPositions[d.semester] || 0.5);
            }).strength(0.1))
            .force('y', d3.forceY().y(d => {
                // Position nodes vertically based on category
                const categoryPositions = {
                    math: 0.15,
                    ai: 0.3,
                    datascience: 0.45,
                    programming: 0.6,
                    systems: 0.75,
                    analytics: 0.5,
                    elective: 0.9
                };
                return this.height * (categoryPositions[d.category] || 0.5);
            }).strength(0.1))
            .on('tick', () => this.ticked());
    }
    
    render() {
        // Create links
        this.linkGroup = this.mainGroup.append('g').attr('class', 'links');
        this.linkElements = this.linkGroup.selectAll('.link')
            .data(this.links)
            .enter()
            .append('path')
            .attr('class', 'link')
            .attr('stroke', '#555')
            .attr('stroke-width', 2)
            .attr('marker-end', 'url(#arrowhead)');
        
        // Create nodes
        this.nodeGroup = this.mainGroup.append('g').attr('class', 'nodes');
        this.nodeElements = this.nodeGroup.selectAll('.node')
            .data(this.nodes)
            .enter()
            .append('g')
            .attr('class', 'node')
            .call(d3.drag()
                .on('start', (event, d) => this.dragStarted(event, d))
                .on('drag', (event, d) => this.dragged(event, d))
                .on('end', (event, d) => this.dragEnded(event, d)));
        
        // Add circles to nodes
        this.nodeElements.append('circle')
            .attr('class', 'node-circle')
            .attr('r', 35)
            .attr('fill', d => d.color)
            .attr('stroke', d => d3.color(d.color).brighter(0.5))
            .style('filter', 'url(#glow)');
        
        // Add semester badge
        this.nodeElements.append('circle')
            .attr('class', 'semester-badge')
            .attr('r', 12)
            .attr('cx', 25)
            .attr('cy', -25)
            .attr('fill', 'rgba(0,0,0,0.7)')
            .attr('stroke', '#fff')
            .attr('stroke-width', 1);
        
        this.nodeElements.append('text')
            .attr('class', 'semester-text')
            .attr('x', 25)
            .attr('y', -21)
            .attr('text-anchor', 'middle')
            .attr('fill', '#fff')
            .attr('font-size', '10px')
            .attr('font-weight', 'bold')
            .text(d => d.semester);
        
        // Add labels
        this.nodeElements.append('text')
            .attr('class', 'node-label')
            .attr('dy', 4)
            .text(d => d.shortName);
        
        // Add event listeners to nodes
        this.nodeElements
            .on('mouseover', (event, d) => this.handleMouseOver(event, d))
            .on('mouseout', (event, d) => this.handleMouseOut(event, d))
            .on('click', (event, d) => this.handleClick(event, d));
    }
    
    ticked() {
        // Update link positions with curved paths
        this.linkElements.attr('d', d => {
            const dx = d.target.x - d.source.x;
            const dy = d.target.y - d.source.y;
            const dr = Math.sqrt(dx * dx + dy * dy) * 0.8;
            return `M${d.source.x},${d.source.y}A${dr},${dr} 0 0,1 ${d.target.x},${d.target.y}`;
        });
        
        // Update node positions
        this.nodeElements.attr('transform', d => `translate(${d.x},${d.y})`);
    }
    
    dragStarted(event, d) {
        if (!event.active) this.simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
    }
    
    dragged(event, d) {
        d.fx = event.x;
        d.fy = event.y;
    }
    
    dragEnded(event, d) {
        if (!event.active) this.simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
    }
    
    handleMouseOver(event, d) {
        const tooltip = document.getElementById('tooltip');
        
        // Find connected nodes and skill transfers
        const connectedLinks = this.links.filter(
            link => link.source.id === d.id || link.target.id === d.id
        );
        
        let skillsHtml = '';
        connectedLinks.forEach(link => {
            if (link.skillTransfer && link.skillTransfer.length > 0) {
                skillsHtml += link.skillTransfer.map(skill => 
                    `<span class="skill-tag">${skill}</span>`
                ).join('');
            }
        });
        
        tooltip.innerHTML = `
            <h4>${d.name}</h4>
            <div style="color: ${d.color}; font-size: 0.8rem; margin-bottom: 5px;">
                ${d.code} | Semester ${d.semester}
            </div>
            ${skillsHtml ? `
                <div style="margin-top: 8px; font-size: 0.8rem; color: #a0a0a0;">Skills Transfer:</div>
                <div class="skills-list">${skillsHtml}</div>
            ` : ''}
        `;
        
        tooltip.style.left = `${event.pageX + 15}px`;
        tooltip.style.top = `${event.pageY + 15}px`;
        tooltip.classList.add('visible');
        
        // Highlight connected nodes and links
        this.highlightConnections(d);
    }
    
    handleMouseOut(event, d) {
        const tooltip = document.getElementById('tooltip');
        tooltip.classList.remove('visible');
        
        // Reset highlights if no node is selected
        if (!this.selectedNode) {
            this.resetHighlights();
        }
    }
    
    handleClick(event, d) {
        event.stopPropagation();
        
        // Toggle selection
        if (this.selectedNode === d) {
            this.selectedNode = null;
            this.resetHighlights();
            this.closeInfoPanel();
        } else {
            this.selectedNode = d;
            this.highlightConnections(d, true);
            this.showInfoPanel(d);
        }
        
        // Update active state
        this.nodeElements.classed('active', node => node === this.selectedNode);
    }
    
    highlightConnections(node, persistent = false) {
        const connectedNodeIds = new Set([node.id]);
        
        // Find all connected nodes
        this.links.forEach(link => {
            if (link.source.id === node.id) {
                connectedNodeIds.add(link.target.id);
            }
            if (link.target.id === node.id) {
                connectedNodeIds.add(link.source.id);
            }
        });
        
        // Highlight/dim nodes
        this.nodeElements
            .classed('highlighted', d => connectedNodeIds.has(d.id))
            .classed('dimmed', d => !connectedNodeIds.has(d.id));
        
        // Highlight/dim links
        this.linkElements
            .classed('highlighted', link => 
                link.source.id === node.id || link.target.id === node.id)
            .classed('dimmed', link => 
                link.source.id !== node.id && link.target.id !== node.id);
    }
    
    resetHighlights() {
        this.nodeElements
            .classed('highlighted', false)
            .classed('dimmed', false);
        
        this.linkElements
            .classed('highlighted', false)
            .classed('dimmed', false);
    }
    
    showInfoPanel(node) {
        const panel = document.getElementById('info-panel');
        const { dependencies, categories } = window.courseData;
        
        // Set title and meta
        document.getElementById('panel-title').textContent = node.name;
        document.getElementById('panel-meta').innerHTML = `
            <span class="tag" style="background: ${node.color}40; color: ${node.color}; border: 1px solid ${node.color};">
                ${categories[node.category].name}
            </span>
            <span class="tag" style="background: rgba(255,255,255,0.1); color: #fff;">
                Semester ${node.semester}
            </span>
            <span class="tag" style="background: rgba(255,255,255,0.05); color: #a0a0a0;">
                ${node.code}
            </span>
        `;
        
        // Set outcomes
        document.getElementById('panel-outcomes').textContent = node.outcomes;
        
        // Set skills
        const skillsHtml = node.skills.map(skill => 
            `<span class="skill-transfer-tag">${skill}</span>`
        ).join('');
        document.getElementById('panel-skills').innerHTML = skillsHtml || 
            '<span class="empty-state">No specific skills listed</span>';
        
        // Find courses this leads to
        const leadsTo = dependencies
            .filter(dep => dep.source === node.id)
            .map(dep => {
                const targetCourse = this.nodes.find(n => n.id === dep.target);
                return { course: targetCourse, skills: dep.skillTransfer };
            });
        
        const leadsToHtml = leadsTo.length > 0 
            ? leadsTo.map(item => `
                <div class="connection-item" data-node-id="${item.course.id}">
                    <span class="connection-dot" style="background: ${item.course.color};"></span>
                    <span class="connection-name">${item.course.shortName}</span>
                </div>
            `).join('')
            : '<span class="empty-state">This is an advanced course</span>';
        document.getElementById('panel-leads-to').innerHTML = leadsToHtml;
        
        // Find prerequisites
        const prereqs = dependencies
            .filter(dep => dep.target === node.id)
            .map(dep => {
                const sourceCourse = this.nodes.find(n => n.id === dep.source);
                return { course: sourceCourse, skills: dep.skillTransfer };
            });
        
        const prereqsHtml = prereqs.length > 0
            ? prereqs.map(item => `
                <div class="connection-item" data-node-id="${item.course.id}">
                    <span class="connection-dot" style="background: ${item.course.color};"></span>
                    <span class="connection-name">${item.course.shortName}</span>
                </div>
            `).join('')
            : '<span class="empty-state">No prerequisites</span>';
        document.getElementById('panel-prereqs').innerHTML = prereqsHtml;
        
        // Set projects you can build
        const projectsHtml = node.projects && node.projects.length > 0
            ? node.projects.map(project => `
                <div class="project-item">${project}</div>
            `).join('')
            : '<span class="empty-state">No projects listed</span>';
        document.getElementById('panel-projects').innerHTML = projectsHtml;
        
        // Set future project ideas
        const futureProjectsHtml = node.futureProjects && node.futureProjects.length > 0
            ? node.futureProjects.map(project => `
                <div class="future-project-item">${project}</div>
            `).join('')
            : '<span class="empty-state">No future projects listed</span>';
        document.getElementById('panel-future-projects').innerHTML = futureProjectsHtml;
        
        // Set industries
        const industriesHtml = node.industries && node.industries.length > 0
            ? node.industries.map(industry => `
                <span class="industry-tag">${industry}</span>
            `).join('')
            : '<span class="empty-state">No industries listed</span>';
        document.getElementById('panel-industries').innerHTML = industriesHtml;
        
        // Add click handlers for connection items
        document.querySelectorAll('.connection-item').forEach(item => {
            item.addEventListener('click', () => {
                const nodeId = item.dataset.nodeId;
                const targetNode = this.nodes.find(n => n.id === nodeId);
                if (targetNode) {
                    this.handleClick({ stopPropagation: () => {} }, targetNode);
                    
                    // Animate to the node
                    this.centerOnNode(targetNode);
                }
            });
        });
        
        panel.classList.add('open');
    }
    
    closeInfoPanel() {
        const panel = document.getElementById('info-panel');
        panel.classList.remove('open');
    }
    
    centerOnNode(node) {
        const scale = 1.5;
        const x = this.width / 2 - node.x * scale;
        const y = this.height / 2 - node.y * scale;
        
        this.svg.transition()
            .duration(750)
            .call(
                d3.zoom().transform,
                d3.zoomIdentity.translate(x, y).scale(scale)
            );
    }
    
    setupEventListeners() {
        // Close panel button
        document.getElementById('close-panel').addEventListener('click', () => {
            this.selectedNode = null;
            this.resetHighlights();
            this.closeInfoPanel();
            this.nodeElements.classed('active', false);
        });
        
        // Click on background to deselect
        this.svg.on('click', () => {
            if (this.selectedNode) {
                this.selectedNode = null;
                this.resetHighlights();
                this.closeInfoPanel();
                this.nodeElements.classed('active', false);
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }
    
    setupFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const semester = btn.dataset.semester;
                this.filterBySemester(semester);
            });
        });
    }
    
    filterBySemester(semester) {
        this.currentFilter = semester;
        
        if (semester === 'all') {
            // Show all nodes and links
            this.nodeElements
                .transition()
                .duration(500)
                .style('opacity', 1)
                .attr('pointer-events', 'all');
            
            this.linkElements
                .transition()
                .duration(500)
                .style('opacity', 1);
        } else {
            const semesterNum = parseInt(semester);
            
            // Get nodes in this semester and their connected nodes
            const semesterNodeIds = new Set(
                this.nodes
                    .filter(n => n.semester === semesterNum)
                    .map(n => n.id)
            );
            
            // Also include connected nodes from adjacent semesters
            this.links.forEach(link => {
                if (semesterNodeIds.has(link.source.id) || semesterNodeIds.has(link.target.id)) {
                    semesterNodeIds.add(link.source.id);
                    semesterNodeIds.add(link.target.id);
                }
            });
            
            // Filter nodes
            this.nodeElements
                .transition()
                .duration(500)
                .style('opacity', d => semesterNodeIds.has(d.id) ? 1 : 0.1)
                .attr('pointer-events', d => semesterNodeIds.has(d.id) ? 'all' : 'none');
            
            // Filter links
            this.linkElements
                .transition()
                .duration(500)
                .style('opacity', link => 
                    (semesterNodeIds.has(link.source.id) && semesterNodeIds.has(link.target.id)) ? 1 : 0.05
                );
        }
    }
    
    handleResize() {
        const container = document.querySelector('.graph-container');
        this.width = container.clientWidth;
        this.height = container.clientHeight;
        
        this.svg
            .attr('width', this.width)
            .attr('height', this.height);
        
        this.simulation
            .force('center', d3.forceCenter(this.width / 2, this.height / 2))
            .alpha(0.3)
            .restart();
    }
}

// Initialize the graph when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new KnowledgeGraph();
});
