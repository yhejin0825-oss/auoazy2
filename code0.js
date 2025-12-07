gdjs._49884_51089_54868_47732Code = {};
gdjs._49884_51089_54868_47732Code.localVariables = [];
gdjs._49884_51089_54868_47732Code.idToCallbackMap = new Map();
gdjs._49884_51089_54868_47732Code.GD_9554256_9553944Objects1= [];
gdjs._49884_51089_54868_47732Code.GD_9554256_9553944Objects2= [];
gdjs._49884_51089_54868_47732Code.GDNewSpriteObjects1= [];
gdjs._49884_51089_54868_47732Code.GDNewSpriteObjects2= [];
gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects1= [];
gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects2= [];
gdjs._49884_51089_54868_47732Code.GD_9552964_9549436Objects1= [];
gdjs._49884_51089_54868_47732Code.GD_9552964_9549436Objects2= [];


gdjs._49884_51089_54868_47732Code.mapOfGDgdjs_9546_959549884_959551089_959554868_959547732Code_9546GD_95959551312_95959551064Objects1Objects = Hashtable.newFrom({"조인": gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects1});
gdjs._49884_51089_54868_47732Code.asyncCallback11943540 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._49884_51089_54868_47732Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("조인"), gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects2);

{for(var i = 0, len = gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects2.length ;i < len;++i) {
    gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects2[i].getBehavior("Tween").addObjectOpacityTween2("QFadein", 255, "easeOutCubic", 1.0, false);
}
}
{for(var i = 0, len = gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects2.length ;i < len;++i) {
    gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects2[i].hide(false);
}
}
gdjs._49884_51089_54868_47732Code.localVariables.length = 0;
}
gdjs._49884_51089_54868_47732Code.idToCallbackMap.set(11943540, gdjs._49884_51089_54868_47732Code.asyncCallback11943540);
gdjs._49884_51089_54868_47732Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._49884_51089_54868_47732Code.localVariables);
for (const obj of gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects1) asyncObjectsList.addObject("조인", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.0), (runtimeScene) => (gdjs._49884_51089_54868_47732Code.asyncCallback11943540(runtimeScene, asyncObjectsList)), 11943540, asyncObjectsList);
}
}

}


};gdjs._49884_51089_54868_47732Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("커서"), gdjs._49884_51089_54868_47732Code.GD_9552964_9549436Objects1);
{for(var i = 0, len = gdjs._49884_51089_54868_47732Code.GD_9552964_9549436Objects1.length ;i < len;++i) {
    gdjs._49884_51089_54868_47732Code.GD_9552964_9549436Objects1[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
{gdjs.evtTools.input.hideCursor(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("조인"), gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._49884_51089_54868_47732Code.mapOfGDgdjs_9546_959549884_959551089_959554868_959547732Code_9546GD_95959551312_95959551064Objects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "편지", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("조인"), gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects1);
{for(var i = 0, len = gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects1.length ;i < len;++i) {
    gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects1[i].hide();
}
}

{ //Subevents
gdjs._49884_51089_54868_47732Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs._49884_51089_54868_47732Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._49884_51089_54868_47732Code.GD_9554256_9553944Objects1.length = 0;
gdjs._49884_51089_54868_47732Code.GD_9554256_9553944Objects2.length = 0;
gdjs._49884_51089_54868_47732Code.GDNewSpriteObjects1.length = 0;
gdjs._49884_51089_54868_47732Code.GDNewSpriteObjects2.length = 0;
gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects1.length = 0;
gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects2.length = 0;
gdjs._49884_51089_54868_47732Code.GD_9552964_9549436Objects1.length = 0;
gdjs._49884_51089_54868_47732Code.GD_9552964_9549436Objects2.length = 0;

gdjs._49884_51089_54868_47732Code.eventsList1(runtimeScene);
gdjs._49884_51089_54868_47732Code.GD_9554256_9553944Objects1.length = 0;
gdjs._49884_51089_54868_47732Code.GD_9554256_9553944Objects2.length = 0;
gdjs._49884_51089_54868_47732Code.GDNewSpriteObjects1.length = 0;
gdjs._49884_51089_54868_47732Code.GDNewSpriteObjects2.length = 0;
gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects1.length = 0;
gdjs._49884_51089_54868_47732Code.GD_9551312_9551064Objects2.length = 0;
gdjs._49884_51089_54868_47732Code.GD_9552964_9549436Objects1.length = 0;
gdjs._49884_51089_54868_47732Code.GD_9552964_9549436Objects2.length = 0;


return;

}

gdjs['_49884_51089_54868_47732Code'] = gdjs._49884_51089_54868_47732Code;
