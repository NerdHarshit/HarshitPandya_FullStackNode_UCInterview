const axios = require("axios");
const { runInThisContext } = require("vm");

const getShowDetails = async(req,res)=>{
    try{
        const response = await axios.get("https://api.tvmaze.com/singlesearch/shows?q=friends");
        const show = response.data;

        res.status(200).json({
            name:show.name,
            genres:show.genres,
            language :show.language,
            runtime :show.runtime,
            summary :show.summary
        });
    }

    catch(error)
    {
        res.status(500).json({error : "Failed to fetch show details"});
    }
};

const getAllEpisodes = async (req,res)=>{
    try{
        const showResponse = await axios.get("https://api.tvmaze.com/singlesearch/shows?q=friends");
        const showid = showResponse.data.id;

        const episodeResponse = await axios.get("https://api.tvmaze.com/shows/${showid}/episodes");

        const episodes = episodeResponse.data.map((episode) => ({
            season : episode.season,
            number : episode.number,
            title : episode.name,
            airdate :episode.airdate

        }));

        res.status(200).json(episodes);
    }

    catch (error) {
    res.status(500).json({ error: 'Failed to fetch episodes' });
  }
};

module.exports = { getShowDetails, getAllEpisodes };
