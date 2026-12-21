import API from "@/api";

 export const createAgent = async ({ name, knowledgeBase, instructions, tools }) => { 
    try { 
        const { data } = await API.post("/api/agent/create", { 
            name, knowledgeBase, instructions, tools, 
        }); 
        return data; 
    } catch (error) { 
        console.error("Create Agent API error:", error); 
        throw error; 
    } 
};

export const getAllAgents = async () => { 
    try { 
        const { data } = await API.get("/api/agent/all"); 
        return data; 
    } catch (error) { 
        console.error("Get All Agents API error:", error); 
        throw error; 
    } 
};  

export const getAgentById = async (id) => { 
    try { 
        const { data } = await API.get(`/api/agent/${id}`);     
        return data; 
    } catch (error) { 
        console.error("Get Agent By ID API error:", error); 
        throw error; 
    } 
}; 

export const deleteAgent = async (id) => { 
    try { 
        const { data } = await API.delete(`/api/agent/${id}`); 
        return data; 
    } catch (error) { 
        console.error("Delete Agent API error:", error); 
        throw error; 
    } 
};