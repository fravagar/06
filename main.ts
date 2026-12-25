huskylens.initI2c()
huskylens.initMode(protocolAlgorithm.ALGORITHM_LINE_TRACKING)
basic.forever(function () {
    huskylens.request()
})
basic.forever(function () {
    huskylens.request()
    if (huskylens.isAppear(0, HUSKYLENSResultType_t.HUSKYLENSResultArrow)) {
    	
    } else {
    	
    }
})
basic.forever(function () {
    huskylens.request()
    if (huskylens.isAppear(0, HUSKYLENSResultType_t.HUSKYLENSResultArrow)) {
    	
    } else {
    	
    }
})
basic.forever(function () {
    huskylens.request()
    if (huskylens.isAppear(0, HUSKYLENSResultType_t.HUSKYLENSResultArrow)) {
    	
    } else {
    	
    }
})
basic.forever(function () {
    huskylens.request()
    if (huskylens.isAppear(0, HUSKYLENSResultType_t.HUSKYLENSResultArrow)) {
    	
    } else {
    	
    }
})
