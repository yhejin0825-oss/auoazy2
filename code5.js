gdjs._47560_51648_47561Code = {};
gdjs._47560_51648_47561Code.localVariables = [];
gdjs._47560_51648_47561Code.idToCallbackMap = new Map();
gdjs._47560_51648_47561Code.GDNewSpriteObjects1= [];
gdjs._47560_51648_47561Code.GDNewSpriteObjects2= [];
gdjs._47560_51648_47561Code.GDNewSprite2Objects1= [];
gdjs._47560_51648_47561Code.GDNewSprite2Objects2= [];
gdjs._47560_51648_47561Code.GDNewSprite3Objects1= [];
gdjs._47560_51648_47561Code.GDNewSprite3Objects2= [];
gdjs._47560_51648_47561Code.GD_9554200_9551648_9549549_9551648Objects1= [];
gdjs._47560_51648_47561Code.GD_9554200_9551648_9549549_9551648Objects2= [];
gdjs._47560_51648_47561Code.GDNewTextObjects1= [];
gdjs._47560_51648_47561Code.GDNewTextObjects2= [];


gdjs._47560_51648_47561Code.mapOfGDgdjs_9546_959547560_959551648_959547561Code_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs._47560_51648_47561Code.GDNewSprite2Objects1});
gdjs._47560_51648_47561Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._47560_51648_47561Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._47560_51648_47561Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._47560_51648_47561Code.GDNewSprite3Objects1[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
{gdjs.evtTools.input.hideCursor(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._47560_51648_47561Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._47560_51648_47561Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._47560_51648_47561Code.GDNewSprite2Objects1[i].getBehavior("Tween").addObjectPositionTween2("Riseup", 620, 420, "easeOutCubic", 1.5, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._47560_51648_47561Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._47560_51648_47561Code.mapOfGDgdjs_9546_959547560_959551648_959547561Code_9546GDNewSprite2Objects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs._47560_51648_47561Code.GDNewTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("편지속지"), gdjs._47560_51648_47561Code.GD_9554200_9551648_9549549_9551648Objects1);
{for(var i = 0, len = gdjs._47560_51648_47561Code.GD_9554200_9551648_9549549_9551648Objects1.length ;i < len;++i) {
    gdjs._47560_51648_47561Code.GD_9554200_9551648_9549549_9551648Objects1[i].getBehavior("Tween").addObjectOpacityTween2("QFadein", 255, "easeOutCubic", 1.5, false);
}
}
{for(var i = 0, len = gdjs._47560_51648_47561Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs._47560_51648_47561Code.GDNewTextObjects1[i].getBehavior("Tween").addObjectOpacityTween2("QFadein", 255, "easeOutCubic", 1.5, false);
}
}
}

}


};

gdjs._47560_51648_47561Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._47560_51648_47561Code.GDNewSpriteObjects1.length = 0;
gdjs._47560_51648_47561Code.GDNewSpriteObjects2.length = 0;
gdjs._47560_51648_47561Code.GDNewSprite2Objects1.length = 0;
gdjs._47560_51648_47561Code.GDNewSprite2Objects2.length = 0;
gdjs._47560_51648_47561Code.GDNewSprite3Objects1.length = 0;
gdjs._47560_51648_47561Code.GDNewSprite3Objects2.length = 0;
gdjs._47560_51648_47561Code.GD_9554200_9551648_9549549_9551648Objects1.length = 0;
gdjs._47560_51648_47561Code.GD_9554200_9551648_9549549_9551648Objects2.length = 0;
gdjs._47560_51648_47561Code.GDNewTextObjects1.length = 0;
gdjs._47560_51648_47561Code.GDNewTextObjects2.length = 0;

gdjs._47560_51648_47561Code.eventsList0(runtimeScene);
gdjs._47560_51648_47561Code.GDNewSpriteObjects1.length = 0;
gdjs._47560_51648_47561Code.GDNewSpriteObjects2.length = 0;
gdjs._47560_51648_47561Code.GDNewSprite2Objects1.length = 0;
gdjs._47560_51648_47561Code.GDNewSprite2Objects2.length = 0;
gdjs._47560_51648_47561Code.GDNewSprite3Objects1.length = 0;
gdjs._47560_51648_47561Code.GDNewSprite3Objects2.length = 0;
gdjs._47560_51648_47561Code.GD_9554200_9551648_9549549_9551648Objects1.length = 0;
gdjs._47560_51648_47561Code.GD_9554200_9551648_9549549_9551648Objects2.length = 0;
gdjs._47560_51648_47561Code.GDNewTextObjects1.length = 0;
gdjs._47560_51648_47561Code.GDNewTextObjects2.length = 0;


return;

}

gdjs['_47560_51648_47561Code'] = gdjs._47560_51648_47561Code;
