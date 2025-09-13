'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import * as d3 from 'd3';
import { useAccount } from 'wagmi';

interface SocialNode {
  id: string;
  name: string;
  avatar?: string;
  interactionCount: number;
  relationship: 'close' | 'frequent' | 'occasional';
  color?: string;
  x?: number;
  y?: number;
  fx?: number;
  fy?: number;
}

interface SocialLink {
  source: string | SocialNode;
  target: string | SocialNode;
  strength: number;
}

export default function SocialMapGraph() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { address, isConnected } = useAccount();
  const [nodes, setNodes] = useState<SocialNode[]>([]);
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [selectedNode, setSelectedNode] = useState<SocialNode | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  const generateMockSocialData = useCallback(() => {
    // Create center node (user)
    const centerNode: SocialNode = {
      id: 'center',
      name: 'You',
      interactionCount: 0,
      relationship: 'close',
      fx: dimensions.width / 2,
      fy: dimensions.height / 2,
    };

    // Generate mock social connections
    const mockNodes: SocialNode[] = [
      centerNode,
      // Close connections (inner circle)
      { id: '1', name: 'Alice', interactionCount: 150, relationship: 'close' },
      { id: '2', name: 'Bob', interactionCount: 120, relationship: 'close' },
      { id: '3', name: 'Charlie', interactionCount: 98, relationship: 'close' },
      { id: '4', name: 'Diana', interactionCount: 87, relationship: 'close' },
      
      // Frequent connections (middle circle)
      { id: '5', name: 'Eve', interactionCount: 65, relationship: 'frequent' },
      { id: '6', name: 'Frank', interactionCount: 52, relationship: 'frequent' },
      { id: '7', name: 'Grace', interactionCount: 48, relationship: 'frequent' },
      { id: '8', name: 'Henry', interactionCount: 42, relationship: 'frequent' },
      { id: '9', name: 'Ivy', interactionCount: 38, relationship: 'frequent' },
      { id: '10', name: 'Jack', interactionCount: 35, relationship: 'frequent' },
      
      // Occasional connections (outer circle)
      { id: '11', name: 'Kate', interactionCount: 25, relationship: 'occasional' },
      { id: '12', name: 'Leo', interactionCount: 22, relationship: 'occasional' },
      { id: '13', name: 'Mia', interactionCount: 18, relationship: 'occasional' },
      { id: '14', name: 'Noah', interactionCount: 15, relationship: 'occasional' },
      { id: '15', name: 'Olivia', interactionCount: 12, relationship: 'occasional' },
      { id: '16', name: 'Peter', interactionCount: 10, relationship: 'occasional' },
      { id: '17', name: 'Quinn', interactionCount: 8, relationship: 'occasional' },
      { id: '18', name: 'Rose', interactionCount: 6, relationship: 'occasional' },
    ];

    const mockLinks: SocialLink[] = mockNodes
      .filter(node => node.id !== 'center')
      .map(node => ({
        source: 'center',
        target: node.id,
        strength: node.interactionCount / 150,
      }));

    setNodes(mockNodes);
    setLinks(mockLinks);
  }, [dimensions.width, dimensions.height]);

  // Mock data for demonstration - in a real app, this would come from Farcaster API
  useEffect(() => {
    if (isConnected && address) {
      generateMockSocialData();
    }
  }, [isConnected, address, generateMockSocialData]);

  useEffect(() => {
    const handleResize = () => {
      const container = svgRef.current?.parentElement;
      if (container) {
        setDimensions({
          width: container.clientWidth,
          height: Math.min(600, window.innerHeight * 0.7),
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!nodes.length || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const { width, height } = dimensions;
    const centerX = width / 2;
    const centerY = height / 2;

    // Define circle radii
    const closeRadius = Math.min(width, height) * 0.15;
    const frequentRadius = Math.min(width, height) * 0.25;
    const occasionalRadius = Math.min(width, height) * 0.35;

    // Create background circles
    const circlesGroup = svg.append('g').attr('class', 'circles');
    
    // Occasional circle (outermost)
    circlesGroup
      .append('circle')
      .attr('cx', centerX)
      .attr('cy', centerY)
      .attr('r', occasionalRadius)
      .attr('fill', 'none')
      .attr('stroke', '#e5e7eb')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '5,5')
      .attr('opacity', 0.5);

    // Frequent circle (middle)
    circlesGroup
      .append('circle')
      .attr('cx', centerX)
      .attr('cy', centerY)
      .attr('r', frequentRadius)
      .attr('fill', 'none')
      .attr('stroke', '#9ca3af')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '3,3')
      .attr('opacity', 0.6);

    // Close circle (innermost)
    circlesGroup
      .append('circle')
      .attr('cx', centerX)
      .attr('cy', centerY)
      .attr('r', closeRadius)
      .attr('fill', 'none')
      .attr('stroke', '#6366f1')
      .attr('stroke-width', 3)
      .attr('opacity', 0.8);

    // Create links
    const linksGroup = svg.append('g').attr('class', 'links');
    const linkElements = linksGroup
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('stroke', '#9ca3af')
      .attr('stroke-width', (d) => Math.max(1, d.strength * 3))
      .attr('opacity', 0.3);

    // Position nodes in circles
    const positionedNodes = nodes.map((node) => {
      if (node.id === 'center') {
        return { ...node, x: centerX, y: centerY, fx: centerX, fy: centerY };
      }

      let radius: number;
      let color: string;
      
      switch (node.relationship) {
        case 'close':
          radius = closeRadius;
          color = '#6366f1';
          break;
        case 'frequent':
          radius = frequentRadius;
          color = '#8b5cf6';
          break;
        case 'occasional':
          radius = occasionalRadius;
          color = '#06b6d4';
          break;
      }

      // Position nodes randomly within their circle
      const angle = Math.random() * 2 * Math.PI;
      const r = radius * (0.8 + Math.random() * 0.2); // Add some randomness
      
      return {
        ...node,
        x: centerX + r * Math.cos(angle),
        y: centerY + r * Math.sin(angle),
        color,
      };
    });

    // Create force simulation
    const simulation = d3
      .forceSimulation(positionedNodes)
      .force('link', d3.forceLink(links).id((d: d3.SimulationNodeDatum) => (d as SocialNode).id).strength(0.1))
      .force('charge', d3.forceManyBody().strength(-50))
      .force('center', d3.forceCenter(centerX, centerY))
      .force('collision', d3.forceCollide().radius(25));

    // Create nodes
    const nodesGroup = svg.append('g').attr('class', 'nodes');
    const nodeElements = nodesGroup
      .selectAll('g')
      .data(positionedNodes)
      .enter()
      .append('g')
      .attr('class', 'node')
      .style('cursor', 'pointer')
      .on('click', (event, d) => setSelectedNode(d))
      .on('mouseover', function(event, d) {
        d3.select(this).select('circle').transition().duration(200).attr('r', d.id === 'center' ? 25 : 18);
      })
      .on('mouseout', function(event, d) {
        d3.select(this).select('circle').transition().duration(200).attr('r', d.id === 'center' ? 20 : 15);
      });

    // Add circles to nodes
    nodeElements
      .append('circle')
      .attr('r', (d) => d.id === 'center' ? 20 : 15)
      .attr('fill', (d: SocialNode) => d.id === 'center' ? '#1f2937' : (d.color || '#6366f1'))
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 3);

    // Add text labels
    nodeElements
      .append('text')
      .text((d) => d.name)
      .attr('text-anchor', 'middle')
      .attr('dy', -25)
      .attr('font-size', '12px')
      .attr('font-weight', 'bold')
      .attr('fill', '#1f2937')
      .attr('pointer-events', 'none');

    // Update positions on simulation tick
    simulation.on('tick', () => {
      linkElements
        .attr('x1', (d: d3.SimulationLinkDatum<SocialNode>) => (d.source as SocialNode).x || 0)
        .attr('y1', (d: d3.SimulationLinkDatum<SocialNode>) => (d.source as SocialNode).y || 0)
        .attr('x2', (d: d3.SimulationLinkDatum<SocialNode>) => (d.target as SocialNode).x || 0)
        .attr('y2', (d: d3.SimulationLinkDatum<SocialNode>) => (d.target as SocialNode).y || 0);

      nodeElements.attr('transform', (d: SocialNode) => `translate(${d.x || 0},${d.y || 0})`);
    });

    return () => {
      simulation.stop();
    };
  }, [nodes, links, dimensions]);

  if (!isConnected) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-md mx-auto">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Connect Your Wallet
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Connect your wallet to view your social interaction map and explore your network connections.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative"
    >
      {/* Legend */}
      <div className="mb-6 flex flex-wrap gap-4 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-indigo-500"></div>
          <span className="text-sm text-gray-600 dark:text-gray-300">Close Connections</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-purple-500"></div>
          <span className="text-sm text-gray-600 dark:text-gray-300">Frequent Interactions</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-cyan-500"></div>
          <span className="text-sm text-gray-600 dark:text-gray-300">Occasional Contacts</span>
        </div>
      </div>

      {/* Graph Container */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        <svg
          ref={svgRef}
          width={dimensions.width}
          height={dimensions.height}
          className="w-full"
        />
      </div>

      {/* Node Details Panel */}
      {selectedNode && selectedNode.id !== 'center' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="absolute top-4 right-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 min-w-48"
        >
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-semibold text-gray-900 dark:text-white">
              {selectedNode.name}
            </h4>
            <button
              onClick={() => setSelectedNode(null)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              ×
            </button>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
            <p>Interactions: {selectedNode.interactionCount}</p>
            <p>Relationship: {selectedNode.relationship}</p>
            <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${
              selectedNode.relationship === 'close' 
                ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200'
                : selectedNode.relationship === 'frequent'
                ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                : 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200'
            }`}>
              {selectedNode.relationship.toUpperCase()}
            </div>
          </div>
        </motion.div>
      )}

      {/* Instructions */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Click on any connection to view details • Hover to highlight
        </p>
      </div>
    </motion.div>
  );
}
