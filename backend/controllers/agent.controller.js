import Agent from "../models/agent.model.js"

export const createAgent = async (req, res) => {
    try {
        const { name, knowledgeBase, instructions, tools } = req.body;
        if (!name?.trim() || !instructions?.trim()) {
            return res.status(400).json({ message: "Name and instructions are required" })
        }
        const userId = req.user?._id
        const agent = await Agent.create({
            name: name.trim(),
            instructions: instructions.trim(),
            knowledgeBase: typeof knowledgeBase === "string" ? knowledgeBase.trim() : "",
            tools: Array.isArray(tools) ? tools : [],
            userId
        })
        return res.status(201).json(agent)
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "An agent with this name already exists" })
        }
        return res.status(500).json({ message: `create agent error ${error.message}` })
    }
}

export const getAllAgents = async (req, res) => {
    try {
        const userId = req.user?._id
        const agents = await Agent.find({ userId }).sort({ createdAt: -1 })
        return res.status(200).json(agents)
    } catch (error) {
        return res.status(500).json({ message: `get all agents error ${error.message}` })
    }
}

export const getAgentById = async (req, res) => {
    try {
        const userId = req.user?._id
        const agentId = req.params.id
        const agent = await Agent.findOne({ _id: agentId, userId })
        if (!agent) {
            return res.status(404).json({ message: "Agent not found" })
        }
        return res.status(200).json(agent)
    } catch (error) {
        return res.status(500).json({ message: `get agent by id error ${error.message}` })
    }
}

export const deleteAgent = async (req, res) => {
    try {
        const userId = req.user?._id
        const agentId = req.params.id
        const agent = await Agent.findOneAndDelete({ _id: agentId, userId })
        if (!agent) {
            return res.status(404).json({ message: "Agent not found" })
        }
        return res.status(200).json(agent)
    } catch (error) {
        return res.status(500).json({ message: `delete agent error ${error.message}` })
    }
}