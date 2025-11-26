var log = {
    info: function(info) {
        console.log("INFO:"+info);
    },
    error: function(error) {
        console.error("ERROR:"+error);
    },
    warning: function(warning) {
        console.warn("WARNING:"+warning);
    }
}

module.exports = log;