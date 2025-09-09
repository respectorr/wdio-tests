class CommunitiesPage{

    get frontend() { return $('a[href="https://dou.ua/forums/tags/Front-end/?from=fpcommunity"]') }  
    get devops() { return $('a[href="https://dou.ua/forums/tags/DevOps/?from=fpcommunity"]') } 
    get joinLink() {return $('//*[text()="+ Приєднатись"]')}



}

export default new CommunitiesPage()