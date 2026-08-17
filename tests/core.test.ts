import * as Path from 'path';
import { expect ,describe ,test } from "vitest"
import {
    InMemDB
} from '@grandlinex/core';
import {
    TestLib,
    setupDevKernel, TestContext,
    TestKernel,
} from '@grandlinex/core/dev';
import  { LangModule, LangClient} from "../src";

const appName = 'TestKernel';
const appCode = 'tkernel';
const pathToTranslation=Path.join(__dirname,"res");
const defaultLangKey="en";

const [kernel] = TestContext.getEntity(
    {
        kernel:new TestKernel(appName, appCode,__dirname),
        cleanUp:true
    }
);
const store = kernel.getConfigStore();
store.set(LangClient.STORE_TRANSLATION_PATH,pathToTranslation)

kernel.addModule(new LangModule(kernel,defaultLangKey,(mod)=>new InMemDB(mod)));

setupDevKernel(kernel);

describe('Clean start', () => {
    test('preload', async () => {
        expect(kernel.getState()).toBe('init');
    });
    test('start kernel', async () => {
        const result = await kernel.start();
        expect(result).toBe(true);
        expect(kernel.getModCount()).toBe(3);
        expect(kernel.getState()).toBe('running');
    });
});
TestLib.testCore();
describe('TestDatabase', () => {

  test('get version', async () => {
    const db = kernel.getChildModule("testModule")?.getDb();
    const conf = await db?.getConfig('dbversion');
    expect(conf?.c_value).not.toBeNull();
  });
})

 describe("MultiLang", ()=>{
   const mod= kernel.getChildModule("lang") as LangModule
    test("lang key in db",async ()=>{
      expect(await mod.getDb().configExist(LangClient.DEFAULT_LANG_DB_KEY)).toBeTruthy()
      const config=await mod.getDb()?.getConfig(LangClient.DEFAULT_LANG_DB_KEY);
      expect(config).not.toBeNull();
      expect(config?.c_value).toBe("en")
    })
   test("validate language",async ()=>{
      const client = mod.getClient()  as LangClient;

      expect(await client.getDbLang()).toBe("en");

      expect(await client.hasLang("en")).toBeTruthy()
      expect(await client.hasLang("de")).toBeTruthy()
      expect(await client.hasLang("fr")).toBeFalsy()

     const list  = await client.getLangList()
     expect(list.length).toBe(2);

     expect(await client.getDefault()).not.toBeUndefined();

   })
   test("translator",async ()=>{
     const client = mod.getClient()  as LangClient;
     const t= await client.getCurTranslator();
     expect(t.get("default:test.key.first")).toBe("helloWorldEn")
     expect(t.get("default:test.key.second")).toBe("helloWorldEn2")
     expect(t.get("default:test.key.third")).toBe("default:test.key.third")
   })
     test("get all translation",async ()=>{
         const client = mod.getClient()  as LangClient;
         const t= await client.getAllTranslation();
         expect(t.length).toBeGreaterThan(0)
     })
   test("translator-default",async ()=>{
     const client = mod.getClient()  as LangClient;
     const t= await client.getCurTranslator(["default"]);
     expect(t.get("default:test.key.first")).toBe("helloWorldEn")
     expect(t.get("default:test.key.second")).toBe("helloWorldEn2")
     expect(t.get("default:test.key.third")).toBe("default:test.key.third")
   })
   test("translator-missing",async ()=>{
     const client = mod.getClient()  as LangClient;
     const t= await client.getCurTranslator(["missing"]);
     expect(t.get("default:test.key.first")).toBe("default:test.key.first")
     expect(t.get("default:test.key.second")).toBe("default:test.key.second")
     expect(t.get("default:test.key.third")).toBe("default:test.key.third")
   })
   test("translator clear",async ()=>{
     const client = mod.getClient()  as LangClient;
     const t= await client.getCurTranslator();
     t.clear()
     expect(t.get("default:test.key.first")).toBe("default:test.key.first")
     expect(t.get("default:test.key.second")).toBe("default:test.key.second")
     expect(t.get("default:test.key.third")).toBe("default:test.key.third")
   })
 })

TestLib.testEnd();

