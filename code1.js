gdjs._54200_51648Code = {};
gdjs._54200_51648Code.localVariables = [];
gdjs._54200_51648Code.idToCallbackMap = new Map();
gdjs._54200_51648Code.GDNewSpriteObjects1= [];
gdjs._54200_51648Code.GDNewSpriteObjects2= [];
gdjs._54200_51648Code.GD_9554200_9551648Objects1= [];
gdjs._54200_51648Code.GD_9554200_9551648Objects2= [];
gdjs._54200_51648Code.GD_9552964_9549436Objects1= [];
gdjs._54200_51648Code.GD_9552964_9549436Objects2= [];
gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1= [];
gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects2= [];
gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1= [];
gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects2= [];
gdjs._54200_51648Code.GD_9551312_9551064Objects1= [];
gdjs._54200_51648Code.GD_9551312_9551064Objects2= [];


gdjs._54200_51648Code.mapOfGDgdjs_9546_959554200_959551648Code_9546GD_95959554200_95959551648Objects1Objects = Hashtable.newFrom({"편지": gdjs._54200_51648Code.GD_9554200_9551648Objects1});
gdjs._54200_51648Code.mapOfGDgdjs_9546_959554200_959551648Code_9546GD_95959551312_95959551064Objects1Objects = Hashtable.newFrom({"조인": gdjs._54200_51648Code.GD_9551312_9551064Objects1});
gdjs._54200_51648Code.asyncCallback11970084 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._54200_51648Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "무감정의방", false);
}
gdjs._54200_51648Code.localVariables.length = 0;
}
gdjs._54200_51648Code.idToCallbackMap.set(11970084, gdjs._54200_51648Code.asyncCallback11970084);
gdjs._54200_51648Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._54200_51648Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs._54200_51648Code.asyncCallback11970084(runtimeScene, asyncObjectsList)), 11970084, asyncObjectsList);
}
}

}


};gdjs._54200_51648Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("커서"), gdjs._54200_51648Code.GD_9552964_9549436Objects1);
{for(var i = 0, len = gdjs._54200_51648Code.GD_9552964_9549436Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9552964_9549436Objects1[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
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
gdjs.copyArray(runtimeScene.getObjects("편지"), gdjs._54200_51648Code.GD_9554200_9551648Objects1);
{for(var i = 0, len = gdjs._54200_51648Code.GD_9554200_9551648Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9554200_9551648Objects1[i].getBehavior("Tween").addObjectPositionTween2("Riseup", 660, 450, "easeOutCubic", 1.5, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("조인"), gdjs._54200_51648Code.GD_9551312_9551064Objects1);
gdjs.copyArray(runtimeScene.getObjects("초대글"), gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1);
gdjs.copyArray(runtimeScene.getObjects("편지속지"), gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1);
{for(var i = 0, len = gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._54200_51648Code.GD_9551312_9551064Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9551312_9551064Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("편지"), gdjs._54200_51648Code.GD_9554200_9551648Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._54200_51648Code.mapOfGDgdjs_9546_959554200_959551648Code_9546GD_95959554200_95959551648Objects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("조인"), gdjs._54200_51648Code.GD_9551312_9551064Objects1);
gdjs.copyArray(runtimeScene.getObjects("초대글"), gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1);
/* Reuse gdjs._54200_51648Code.GD_9554200_9551648Objects1 */
gdjs.copyArray(runtimeScene.getObjects("편지속지"), gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1);
{for(var i = 0, len = gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1[i].getBehavior("Tween").addObjectOpacityTween2("QFadein", 255, "easeOutCubic", 1.5, false);
}
}
{for(var i = 0, len = gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1[i].getBehavior("Tween").addObjectOpacityTween2("QFadein", 255, "easeOutCubic", 1.5, false);
}
}
{for(var i = 0, len = gdjs._54200_51648Code.GD_9551312_9551064Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9551312_9551064Objects1[i].getBehavior("Tween").addObjectOpacityTween2("QFadein", 255, "easeOutCubic", 1.5, false);
}
}
{for(var i = 0, len = gdjs._54200_51648Code.GD_9554200_9551648Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9554200_9551648Objects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeOut", 0, "linear", 1.5, false);
}
}
{for(var i = 0, len = gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._54200_51648Code.GD_9551312_9551064Objects1.length ;i < len;++i) {
    gdjs._54200_51648Code.GD_9551312_9551064Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("조인"), gdjs._54200_51648Code.GD_9551312_9551064Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._54200_51648Code.mapOfGDgdjs_9546_959554200_959551648Code_9546GD_95959551312_95959551064Objects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs._54200_51648Code.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs._54200_51648Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._54200_51648Code.GDNewSpriteObjects1.length = 0;
gdjs._54200_51648Code.GDNewSpriteObjects2.length = 0;
gdjs._54200_51648Code.GD_9554200_9551648Objects1.length = 0;
gdjs._54200_51648Code.GD_9554200_9551648Objects2.length = 0;
gdjs._54200_51648Code.GD_9552964_9549436Objects1.length = 0;
gdjs._54200_51648Code.GD_9552964_9549436Objects2.length = 0;
gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1.length = 0;
gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects2.length = 0;
gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1.length = 0;
gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects2.length = 0;
gdjs._54200_51648Code.GD_9551312_9551064Objects1.length = 0;
gdjs._54200_51648Code.GD_9551312_9551064Objects2.length = 0;

gdjs._54200_51648Code.eventsList1(runtimeScene);
gdjs._54200_51648Code.GDNewSpriteObjects1.length = 0;
gdjs._54200_51648Code.GDNewSpriteObjects2.length = 0;
gdjs._54200_51648Code.GD_9554200_9551648Objects1.length = 0;
gdjs._54200_51648Code.GD_9554200_9551648Objects2.length = 0;
gdjs._54200_51648Code.GD_9552964_9549436Objects1.length = 0;
gdjs._54200_51648Code.GD_9552964_9549436Objects2.length = 0;
gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects1.length = 0;
gdjs._54200_51648Code.GD_9554200_9551648_9549549_9551648Objects2.length = 0;
gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects1.length = 0;
gdjs._54200_51648Code.GD_9552488_9545824_9544544Objects2.length = 0;
gdjs._54200_51648Code.GD_9551312_9551064Objects1.length = 0;
gdjs._54200_51648Code.GD_9551312_9551064Objects2.length = 0;


return;

}

gdjs['_54200_51648Code'] = gdjs._54200_51648Code;
